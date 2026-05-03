import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle, Polygon, Rect } from 'react-native-svg';

const { width: W, height: H } = Dimensions.get('window');

const COLORS = [
  '#FF3B30', '#FF9500', '#34C759', '#007AFF',
  '#AF52DE', '#FFD60A', '#FF2D55', '#5AC8FA',
];
type Shape = 'rect' | 'circle' | 'triangle';
const SHAPES: Shape[] = ['rect', 'circle', 'triangle'];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

// ---------------------------------------------------------------------------
// Piece data — created once per burst, animated entirely on native thread
// ---------------------------------------------------------------------------
interface Piece {
  id: number;
  spawnX: number;
  color: string;
  shape: Shape;
  size: number;
  translateX: Animated.Value;
  translateY: Animated.Value;
  rotate: Animated.Value;
  opacity: Animated.Value;
}

function buildPieces(count: number): Piece[] {
  return Array.from({ length: count }, (_, i) => {
    const fromLeft = i % 2 === 0;
    const spawnX = fromLeft ? rand(W * 0.05, W * 0.3) : rand(W * 0.7, W * 0.95);
    return {
      id: i,
      spawnX,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      size: rand(4, 8),
      translateX: new Animated.Value(spawnX),
      translateY: new Animated.Value(H),
      rotate: new Animated.Value(0),
      opacity: new Animated.Value(0),
    };
  });
}

// ---------------------------------------------------------------------------
// Single piece view
// ---------------------------------------------------------------------------
const AnimatedView = Animated.createAnimatedComponent(View);

function PieceView({ piece }: { piece: Piece }) {
  const s = piece.size;
  const sz = s * 3;
  const rotateStr = piece.rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });
  return (
    <AnimatedView
      style={[
        styles.piece,
        {
          opacity: piece.opacity,
          transform: [
            { translateX: piece.translateX },
            { translateY: piece.translateY },
            { rotate: rotateStr },
          ],
        },
      ]}
    >
      <Svg width={sz} height={sz}>
        {piece.shape === 'rect' && (
          <Rect x={0} y={s * 0.6} width={s * 2.2} height={s * 0.75} fill={piece.color} rx={1} />
        )}
        {piece.shape === 'circle' && (
          <Circle cx={s} cy={s} r={s * 0.8} fill={piece.color} />
        )}
        {piece.shape === 'triangle' && (
          <Polygon points={`${s},0 ${s * 2.2},${s * 1.8} 0,${s * 1.8}`} fill={piece.color} />
        )}
      </Svg>
    </AnimatedView>
  );
}

// ---------------------------------------------------------------------------
// A single self-contained burst — mounts, animates, then calls onDone
// ---------------------------------------------------------------------------
interface BurstProps {
  id: number;
  count: number;
  onDone: (id: number) => void;
}

function ConfettiBurst({ id, count, onDone }: BurstProps) {
  const pieces = useRef<Piece[]>(buildPieces(count));
  const masterAnim = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    const anims = pieces.current.map((p) => {
      const fromLeft = p.id % 2 === 0;
      const driftX = fromLeft
        ? p.spawnX + rand(W * 0.1, W * 0.55)
        : p.spawnX - rand(W * 0.1, W * 0.55);
      const peakY = rand(H * 0.05, H * 0.45);
      const rise = rand(500, 750);
      const fall = rand(900, 1300);
      const total = rise + fall;
      const delay = rand(0, 180);

      return Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(p.translateX, {
            toValue: driftX,
            duration: total,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(p.translateY, {
              toValue: peakY,
              duration: rise,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(p.translateY, {
              toValue: H + 40,
              duration: fall,
              easing: Easing.in(Easing.quad),
              useNativeDriver: true,
            }),
          ]),
          Animated.timing(p.rotate, {
            toValue: 1,
            duration: total,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(p.opacity, {
              toValue: 1,
              duration: 120,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(p.opacity, {
              toValue: 1,
              duration: Math.max(0, total - 120 - 400),
              useNativeDriver: true,
            }),
            Animated.timing(p.opacity, {
              toValue: 0,
              duration: 400,
              easing: Easing.in(Easing.ease),
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]);
    });

    masterAnim.current = Animated.parallel(anims);
    masterAnim.current.start(({ finished }) => {
      if (finished) onDone(id);
    });

    return () => {
      masterAnim.current?.stop();
    };
  }, []);

  return (
    <>
      {pieces.current.map((p) => (
        <PieceView key={p.id} piece={p} />
      ))}
    </>
  );
}

// ---------------------------------------------------------------------------
// Manager — keeps a list of active bursts, each fully independent
// ---------------------------------------------------------------------------
interface Props {
  burstKey: number;
  count?: number;
}

export default function ConfettiOverlay({ burstKey, count = 60 }: Props) {
  // Each entry is a unique burst id
  const [bursts, setBursts] = useState<number[]>([]);
  const burstIdRef = useRef(0);

  useEffect(() => {
    if (burstKey === 0) return;
    // Spawn a new independent burst — never cancels existing ones
    const newId = ++burstIdRef.current;
    setBursts((prev) => [...prev, newId]);
  }, [burstKey]);

  const handleDone = useCallback((id: number) => {
    setBursts((prev) => prev.filter((b) => b !== id));
  }, []);

  // No overlay at all when nothing is animating — zero touch interception
  if (bursts.length === 0) return null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      {bursts.map((id) => (
        <ConfettiBurst key={id} id={id} count={count} onDone={handleDone} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  piece: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
