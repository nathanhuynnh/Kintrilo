import React, { useState } from 'react';
import { Platform, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Path, G } from 'react-native-svg';
import { armTarget } from '../data/anatomy';
import { styles } from './ui';

type Props = { view: 'front' | 'back' | 'deep'; selected: string; onSelect: (id: string) => void };
export function ArmAtlas({ view, selected, onSelect }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? selected;
  const target = (id: string) => ({ fill: active === id ? '#D83453' : 'url(#muscle)', stroke: active === id ? '#7B1430' : '#A45060', strokeWidth: active === id ? 2.5 : 1,
    ...(Platform.OS === 'web' ? { onClick: () => onSelect(id), onMouseEnter: () => setHovered(id), onMouseLeave: () => setHovered(null), style: { cursor: 'pointer' } } : { onPress: () => onSelect(id) }) });
  return <View>
    <Svg width="100%" height={410} viewBox="0 0 300 450" accessibilityLabel={`${view} right upper arm detail. Use the labeled muscle buttons below to select a muscle.`}>
      <Defs>
        <LinearGradient id="muscle" x1="0" y1="0" x2="1" y2="0"><Stop offset="0" stopColor="#A95367"/><Stop offset="0.45" stopColor="#EC9A9C"/><Stop offset="1" stopColor="#AD5268"/></LinearGradient>
        <LinearGradient id="tissue" x1="0" y1="0" x2="1" y2="0"><Stop offset="0" stopColor="#B4BAC3"/><Stop offset="0.5" stopColor="#EEF0F1"/><Stop offset="1" stopColor="#B9BFC7"/></LinearGradient>
      </Defs>
      <Path d="M99 24 Q147 3 192 34 Q221 55 217 96 L203 206 Q199 244 207 268 L239 381 Q247 413 231 431 L207 430 L183 353 L160 292 L136 290 L123 357 L111 425 L86 427 Q77 409 83 386 L103 287 Q106 259 99 236 L77 128 Q62 56 99 24Z" fill="url(#tissue)" stroke="#9CA5AF" strokeWidth={1.5}/>
      <Path d="M99 24 Q147 3 192 34 Q214 50 214 81 Q186 72 169 100 L132 109 Q107 78 77 95 Q69 49 99 24Z" fill="#ADB7C2" stroke="#909BA8"/>
      {view === 'front' && <>
        <Path d="M132 91 Q115 117 116 161 Q120 207 143 251 L154 263 L156 205 L158 120 Q151 96 132 91Z" {...target('biceps-long')}/>
        <Path d="M162 94 Q185 87 195 108 Q203 147 184 207 L158 264 L157 204 L159 123Z" {...target('biceps-short')}/>
      </>}
      {view === 'back' && <>
        <Path d="M126 87 Q108 95 109 142 L119 213 L149 265 L155 201 L151 108Z" {...target('triceps-long')}/>
        <Path d="M161 95 Q191 78 201 105 Q213 150 184 212 L157 263 L156 202Z" {...target('triceps-lateral')}/>
      </>}
      {view === 'deep' && <>
        <Path d="M122 113 Q157 93 184 121 L179 192 Q169 234 151 264 Q122 232 114 187Z" {...target('brachialis')}/>
        <Path d="M188 139 Q205 170 186 216 L166 269 L154 279 L160 246 L178 203Z" {...target('triceps-medial')}/>
      </>}
      <G fill="none" stroke="#FFE3E3" strokeWidth={1} opacity={0.65} pointerEvents="none">
        <Path d="M130 112 Q126 172 145 233 M139 111 Q136 173 150 231 M175 111 Q185 159 163 229 M184 117 Q190 162 170 217 M124 141 Q125 204 149 247 M137 134 Q139 196 155 237"/>
      </G>
      <Path d="M147 264 L158 266 L165 289 L151 302 L139 286Z M106 302 L96 393 M190 305 L226 409" fill="#ECE8E2" stroke="#A4ABB4" pointerEvents="none"/>
    </Svg>
    <Text accessibilityLiveRegion="polite" style={[styles.heading, { textAlign: 'center' }]}>{armTarget(active)?.name ?? 'Choose a muscle'}</Text>
    <Text style={[styles.muted, { textAlign: 'center' }]}>Right arm · {view === 'deep' ? 'schematic exposure of deeper muscles' : `${view} view`}</Text>
  </View>;
}
