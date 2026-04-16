import { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const SPRING_CONFIG = {
  damping: 20,
  stiffness: 200,
  mass: 0.8,
};

// Icon renderer that supports multiple icon families
function TabIcon({ iconFamily, iconName, size, color }) {
  switch (iconFamily) {
    case 'material':
      return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
    case 'ionicons':
      return <Ionicons name={iconName} size={size} color={color} />;
    default:
      return <Feather name={iconName} size={size} color={color} />;
  }
}

export default function CustomTabBar({ state, descriptors, navigation }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const screenWidth = Dimensions.get('window').width;

  // Calculate tab width based on visible routes
  const tabCount = state.routes.length;
  const TAB_WIDTH = screenWidth / tabCount;

  // Indicator dimensions — a pill behind the icon+label
  const INDICATOR_WIDTH = 56;
  const INDICATOR_HEIGHT = 52;

  // Animated position for the sliding indicator
  const indicatorX = useSharedValue(
    state.index * TAB_WIDTH + (TAB_WIDTH - INDICATOR_WIDTH) / 2
  );

  useEffect(() => {
    indicatorX.value = withSpring(
      state.index * TAB_WIDTH + (TAB_WIDTH - INDICATOR_WIDTH) / 2,
      SPRING_CONFIG
    );
  }, [state.index, TAB_WIDTH]);

  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: '#1a1a24',
          borderTopColor: 'rgba(255, 255, 255, 0.06)',
          paddingBottom: Math.max(insets.bottom, 4),
        },
      ]}
    >
      {/* Sliding indicator */}
      <Animated.View
        style={[
          styles.indicator,
          {
            width: INDICATOR_WIDTH,
            height: INDICATOR_HEIGHT,
            backgroundColor: colors.primary,
          },
          indicatorAnimatedStyle,
        ]}
      />

      {/* Tab items */}
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const iconName = options.tabBarIconName || 'circle';
        const iconFamily = options.tabBarIconFamily || 'feather';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tab}
            activeOpacity={0.7}
          >
            <View style={styles.iconWrapper}>
              <TabIcon
                iconFamily={iconFamily}
                iconName={iconName}
                size={20}
                color={isFocused ? '#ffffff' : 'rgba(255, 255, 255, 0.4)'}
              />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: isFocused ? '#ffffff' : 'rgba(255, 255, 255, 0.4)',
                  opacity: isFocused ? 1 : 0.7,
                },
              ]}
              numberOfLines={1}
            >
              {label.toUpperCase()}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 72,
    borderTopWidth: 1,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    top: 8,
    borderRadius: 14,
    elevation: 8,
    shadowColor: '#6c63ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    zIndex: 1,
  },
  iconWrapper: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginTop: 2,
  },
});
