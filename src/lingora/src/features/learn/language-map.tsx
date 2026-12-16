import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

import { languageAreas } from './language-areas';
import { circleRegions, loadShapes, project, shapesFor, shapesLoaded } from './language-geo';

/**
 * Where a language is spoken: highlighted countries and regions on a small map.
 * Tap it to see it larger with the region names.
 */
export function LanguageMap({ courseId, languageName, compact = false }: { courseId: string; languageName: string; compact?: boolean }) {
  const { styles, colors } = useThemedStyles(createStyles);
  const area = languageAreas[courseId];
  const [open, setOpen] = useState(!compact);
  const [ready, setReady] = useState(shapesLoaded);
  useEffect(() => {
    if (ready) return;
    let live = true;
    loadShapes().then(() => { if (live) setReady(true); }, () => {});
    return () => { live = false; };
  }, [ready]);
  const shapes = useMemo(() => (ready ? shapesFor(courseId) : undefined), [courseId, ready]);
  const circles = useMemo(() => (area && ready ? circleRegions(courseId, area) : []), [courseId, area, ready]);
  if (!area) return null;

  const [west, south, east, north] = area.view;
  const [x0, y1] = project(west, south);
  const [x1, y0] = project(east, north);
  const width = x1 - x0;
  const height = y1 - y0;
  const unit = Math.max(width, height) / 100;
  const showLabels = open && (area.markers?.length ?? 0) <= 8;

  return (
    <Pressable onPress={() => setOpen(!open)} accessibilityRole="button"
      accessibilityLabel={`${t('Where {language} is spoken', { language: languageName })}. ${t(area.note)}`}
      style={styles.card}>
      <View style={styles.head}>
        <AppText variant="label" color="primary">{t('🗺️ WHERE {language} IS SPOKEN', { language: languageName.toUpperCase() })}</AppText>
        {compact ? <AppText variant="small" color="textSecondary">{open ? t('Smaller') : t('Larger')}</AppText> : null}
      </View>
      <View style={[styles.mapBox, { aspectRatio: width / height, maxHeight: open ? 320 : 130 }]}>
        <Svg width="100%" height="100%" viewBox={`${x0} ${y0} ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
          <Rect x={x0} y={y0} width={width} height={height} fill={colors.primarySoft} opacity={0.5} />
          {shapes?.o ? <Path d={shapes.o} fill={colors.surfaceMuted} stroke={colors.surface} strokeWidth={unit * 0.25} strokeLinejoin="round" /> : null}
          {shapes?.p ? <Path d={shapes.p} fill="#F2B705" fillOpacity={0.75} stroke={colors.surface} strokeWidth={unit * 0.25} strokeLinejoin="round" /> : null}
          {shapes?.m ? <Path d={shapes.m} fill={colors.primary} stroke={colors.surface} strokeWidth={unit * 0.25} strokeLinejoin="round" /> : null}
          {/* Parts of a country where it is the main language (e.g. German-speaking Switzerland). */}
          {shapes?.mr ? <Path d={shapes.mr} fill={colors.primary} stroke={colors.primary} strokeWidth={unit * 0.3} strokeLinejoin="round" /> : null}
          {/* The language's own regions: provinces, cantons and states with their real borders. */}
          {shapes?.r ? <Path d={shapes.r} fill="#F2B705" stroke="#F2B705" strokeWidth={unit * 0.35} strokeLinejoin="round" /> : null}
          {circles.map((region, index) => {
            const [x, y] = project(region.lon, region.lat);
            const r = region.r / Math.cos(region.lat * Math.PI / 180);
            return <Circle key={`r${index}`} cx={x} cy={y} r={r} fill="#F2B705" fillOpacity={0.6} />;
          })}
          {(area.markers ?? []).map((marker) => {
            const [x, y] = project(marker.lon, marker.lat);
            // Labels near the right edge go to the left of their dot.
            const nearRight = x > x0 + width * 0.62;
            const labelX = nearRight ? x - unit * 2 : x + unit * 2;
            const anchor = nearRight ? 'end' : 'start';
            return (
              <G key={marker.label}>
                <Circle cx={x} cy={y} r={unit * (open ? 1.4 : 2)} fill="#D23F57" stroke="#FFFFFF" strokeWidth={unit * 0.5} />
                {showLabels ? (
                  <>
                    {/* Halo first, then the text, so labels stay readable on any colour. */}
                    <SvgText x={labelX} y={y + unit * 1.1} textAnchor={anchor} fontSize={unit * 3.4} fontWeight="700" fill={colors.surface}
                      stroke={colors.surface} strokeWidth={unit * 0.8}>{marker.label}</SvgText>
                    <SvgText x={labelX} y={y + unit * 1.1} textAnchor={anchor} fontSize={unit * 3.4} fontWeight="700" fill={colors.text}>{marker.label}</SvgText>
                  </>
                ) : null}
              </G>
            );
          })}
        </Svg>
      </View>
      {open ? (
        <View style={styles.legend}>
          {area.main?.length ? <Legend color={colors.primary} label={t('Main language')} /> : null}
          {shapes?.r || circles.length ? <Legend color="#F2B705" label={shapes?.r && !circles.length ? t('Language area') : t('Language area (simplified)')} round={!shapes?.r} /> : null}
          {/* Countries coloured whole although it is not their main language: a common second language there. */}
          {shapes?.p ? <Legend color="#F2B705CC" label={t('Widely spoken as a second language')} /> : null}
          {area.markers?.length ? <Legend color="#D23F57" label={t('Regions and cities')} round /> : null}
        </View>
      ) : null}
      <AppText variant="caption" color="textSecondary" numberOfLines={open ? undefined : 2}>{t(area.note)}</AppText>
    </Pressable>
  );
}

function Legend({ color, label, round }: { color: string; label: string; round?: boolean }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.legendItem}>
      <View style={[styles.swatch, { backgroundColor: color }, round && styles.round]} />
      <AppText variant="small" color="textSecondary">{label}</AppText>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    gap: spacing.xs, padding: spacing.md, borderRadius: radius.xl, borderWidth: 1,
    borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mapBox: { width: '100%', alignSelf: 'center', borderRadius: radius.lg, overflow: 'hidden' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  round: { borderRadius: 6 },
});
