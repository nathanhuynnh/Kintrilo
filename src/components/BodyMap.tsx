import React, { useState } from 'react';
import { Platform } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Muscle } from '../domain/types';
import { colors } from './ui';

export function BodyMap({ selected, back, onSelect }: { selected: Muscle; back: boolean; onSelect: (muscle: Muscle) => void }) {
  const [hovered, setHovered] = useState<Muscle | null>(null);
  const fill = (muscle: Muscle) => selected === muscle || hovered === muscle ? '#E53E56' : muscle === 'Arms' ? '#EBA06A' : muscle === 'Legs' ? '#BC5B9C' : '#CC7180';
  const select = (muscle: Muscle) => Platform.OS === 'web'
    ? { onClick: () => onSelect(muscle), onMouseEnter: () => setHovered(muscle), onMouseLeave: () => setHovered(null), style: { cursor: 'pointer' } }
    : { onPress: () => onSelect(muscle) };
  return <Svg width="100%" height={360} viewBox="0 0 220 390" accessibilityLabel={`${back ? 'Back' : 'Front'} body illustration. Choose a muscle using the buttons below.`}>
    <Circle cx={110} cy={28} r={19} fill="#C8C8CA" stroke="#A5A5A8" />
    <Path d="M100 48 L120 48 L125 59 L95 59Z" fill="#B8B8BA" />
    <Path d="M94 56 Q60 56 52 84 L43 155 L30 198 L40 207 L55 171 L66 120 L70 189 L76 248 L77 340 L88 363 L101 350 L107 257 L113 257 L119 350 L132 363 L143 340 L144 248 L150 189 L154 120 L165 171 L180 207 L190 198 L177 155 L168 84 Q160 56 126 56Z" fill="#D0D0D2" stroke="#A5A5A8" strokeWidth={2} />
    <Path d="M94 60 L78 61 Q59 65 56 86 L77 93 L88 79Z M126 60 L142 61 Q161 65 164 86 L143 93 L132 79Z" fill={fill('Shoulders')} {...select('Shoulders')} />
    <Path d="M57 89 L76 96 L69 153 L55 186 L43 182 L49 143Z M163 89 L144 96 L151 153 L165 186 L177 182 L171 143Z" fill={fill('Arms')} {...select('Arms')} />
    <Path d="M88 65 L108 66 L108 110 L82 116 L78 91Z M132 65 L112 66 L112 110 L138 116 L142 91Z" fill={fill(back ? 'Back' : 'Chest')} {...select(back ? 'Back' : 'Chest')} />
    <Path d="M83 119 L108 114 L108 170 L84 180 L79 148Z M137 119 L112 114 L112 170 L136 180 L141 148Z" fill={fill(back ? 'Back' : 'Core')} {...select(back ? 'Back' : 'Core')} />
    <Path d="M84 184 L108 176 L107 232 L100 277 L98 309 L81 309 L76 270 L77 224Z M136 184 L112 176 L113 232 L120 277 L122 309 L139 309 L144 270 L143 224Z" fill={fill('Legs')} {...select('Legs')} />
    {back && <Path d="M84 183 Q97 177 109 188 L106 216 Q94 226 80 211Z M136 183 Q123 177 111 188 L114 216 Q126 226 140 211Z" fill={fill('Legs')} {...select('Legs')} />}
    {!back && <Path d="M98 120 L108 120 L108 145 L97 143Z M112 120 L122 120 L123 143 L112 145Z M97 148 L108 150 L108 173 L96 171Z M112 150 L123 148 L124 171 L112 173Z" fill={fill('Core')} {...select('Core')} />}
    <Path d="M78 314 L99 314 L96 352 L85 360Z M121 314 L142 314 L135 360 L124 352Z" fill={fill('Legs')} {...select('Legs')} />
    <Path d="M82 364 L78 380 L100 380 L100 363Z M120 363 L120 380 L142 380 L138 364Z" fill="#B8B8BA" stroke="#9B9B9D" />
    <Path d="M110 62 L110 178 M81 102 L107 111 M139 102 L113 111 M85 135 L106 142 M135 135 L114 142 M84 188 L103 231 M136 188 L117 231" stroke="#F7DDE0" strokeWidth={2} fill="none" pointerEvents="none" />
  </Svg>;
}
