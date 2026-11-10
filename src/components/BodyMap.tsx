import React from 'react';
import { Platform } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Muscle } from '../domain/types';
import { colors } from './ui';

export function BodyMap({ selected, back, onSelect }: { selected: Muscle; back: boolean; onSelect: (muscle: Muscle) => void }) {
  const fill = (muscle: Muscle) => selected === muscle ? colors.dark : '#C8CAD2';
  const select = (muscle: Muscle) => Platform.OS === 'web'
    ? { onClick: () => onSelect(muscle) }
    : { onPress: () => onSelect(muscle) };
  return <Svg width="100%" height={310} viewBox="0 0 220 330" accessibilityLabel={`${back ? 'Back' : 'Front'} body illustration. Choose a muscle using the buttons below.`}>
    <Circle cx={110} cy={28} r={19} fill="#AEB0B8" />
    <Path d="M100 48 L120 48 L125 59 L95 59Z" fill="#AEB0B8" />
    <Path d="M94 60 L78 61 Q59 65 56 86 L77 93 L88 79Z M126 60 L142 61 Q161 65 164 86 L143 93 L132 79Z" fill={fill('Shoulders')} {...select('Shoulders')} />
    <Path d="M57 89 L76 96 L69 153 L55 186 L43 182 L49 143Z M163 89 L144 96 L151 153 L165 186 L177 182 L171 143Z" fill={fill('Arms')} {...select('Arms')} />
    <Path d="M88 65 L108 66 L108 110 L82 116 L78 91Z M132 65 L112 66 L112 110 L138 116 L142 91Z" fill={fill(back ? 'Back' : 'Chest')} {...select(back ? 'Back' : 'Chest')} />
    <Path d="M83 119 L108 114 L108 170 L84 180 L79 148Z M137 119 L112 114 L112 170 L136 180 L141 148Z" fill={fill(back ? 'Back' : 'Core')} {...select(back ? 'Back' : 'Core')} />
    <Path d="M84 184 L108 176 L107 232 L100 277 L98 309 L81 309 L76 270 L77 224Z M136 184 L112 176 L113 232 L120 277 L122 309 L139 309 L144 270 L143 224Z" fill={fill('Legs')} {...select('Legs')} />
    <Rect x={79} y={312} width={21} height={9} rx={4} fill="#AEB0B8" /><Rect x={120} y={312} width={21} height={9} rx={4} fill="#AEB0B8" />
  </Svg>;
}
