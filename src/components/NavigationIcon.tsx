import type { ColorValue } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

interface NavigationIconProps {
  name: 'tour' | 'map' | 'book' | 'profile';
  color: ColorValue;
  size: number;
  focused: boolean;
}

export function NavigationIcon({ name, color, size, focused }: NavigationIconProps) {
  const fill = focused ? color : 'none';

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden={true}
    >
      <G
        stroke={color}
        strokeWidth={focused ? 2.1 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {name === 'tour' && (
          <>
            <Circle cx="12" cy="12" r="9" fill={fill} fillOpacity={0.12} />
            <Path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2z" fill={fill} />
          </>
        )}
        {name === 'map' && (
          <>
            <Path d="M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5L15 20l-6-2.5-5.5 2.5V6.5z" fill={fill} fillOpacity={0.12} />
            <Path d="M9 4v13.5M15 6.5V20" fill="none" />
          </>
        )}
        {name === 'book' && (
          <>
            <Rect x="4" y="5.5" width="16" height="15" rx="2" fill={fill} fillOpacity={0.12} />
            <Path d="M8 3.5v4M16 3.5v4M4 10h16M8 14h2M14 14h2M8 17h2" fill="none" />
          </>
        )}
        {name === 'profile' && (
          <>
            <Circle cx="12" cy="8" r="3.5" fill={fill} fillOpacity={0.12} />
            <Path d="M4.5 19.5a7.5 7.5 0 0115 0" fill={fill} fillOpacity={0.12} />
          </>
        )}
      </G>
    </Svg>
  );
}
