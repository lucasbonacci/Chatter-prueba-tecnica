
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { notificationRef } from '../../utils/notificationRef';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';
import { ThemedView } from '../ThemedView/ThemedView';

export const NotificationToast = () => {
    const insets = useSafeAreaInsets();
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');

    const translateY = useSharedValue(-100);

    const hide = useCallback(() => {
        translateY.value = withTiming(-100, { duration: 300 }, () => {
            runOnJS(setVisible)(false);
        });
    }, [translateY]);

    const show = useCallback((msg: string) => {
        setMessage(msg);
        setVisible(true);
        translateY.value = withSpring(insets.top + 10, { damping: 15 });

        // Auto hide after 4 seconds
        const timeout = setTimeout(() => {
            hide();
        }, 4000);
        return () => clearTimeout(timeout);
    }, [insets.top, translateY, hide]);

    useEffect(() => {
        notificationRef.current = {
            show: (msg) => {
                show(msg);
            },
        };

        return () => {
            notificationRef.current = null;
        };
    }, [show]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }],
        };
    });

    if (!visible) return null;

    return (
        <Animated.View style={[styles.container, animatedStyle, { top: 0 }]}>
            <ThemedView style={[styles.content, { backgroundColor: '#ef4444' }]} lightColor="#ef4444" darkColor="#ef4444">
                <Icon name="exclamationmark.circle.fill" size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
                <Text style={styles.text} type="defaultSemiBold">{message}</Text>
            </ThemedView>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 20,
        right: 20,
        zIndex: 9999,
        alignItems: 'center',
    },
    content: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        width: '100%',
    },
    text: {
        color: '#FFFFFF',
        flex: 1,
        textAlign: 'center',
    },
});
