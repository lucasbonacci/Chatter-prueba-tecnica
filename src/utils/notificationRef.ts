

type NotificationServiceType = {
    show: (message: string) => void;
};

export const notificationRef: { current: NotificationServiceType | null } = {
    current: null,
};

export const NotificationService = {
    show: (message: string) => {
        if (notificationRef.current) {
            notificationRef.current.show(message);
        } else {
            console.warn("NotificationService: Reference not set. Message:", message);
        }
    },
};
