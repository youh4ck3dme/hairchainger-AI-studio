import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useNotification } from '../hooks/useNotification';
import { requestNotificationPermission, isPushSupported } from '../services/firebaseService';

const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

const BellOffIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 17.657L6.343 6.343m12.314 0l-1.591-1.591a2.002 2.002 0 00-2.828 0L6.343 17.657m1.591 1.591L6.343 17.657m11.314 0L12 12m0 0l-2.05-2.05m2.05 2.05L12 12M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341" />
    </svg>
);


const NotificationBell: React.FC = () => {
    const { t } = useTranslation();
    const { addNotification } = useNotification();
    const [permission, setPermission] = useState<NotificationPermission>('default');
    const [supported, setSupported] = useState(false);

    useEffect(() => {
        isPushSupported().then(isSupported => {
            setSupported(isSupported);
            if (isSupported && 'permission' in Notification) {
                setPermission(Notification.permission);
            }
        });
    }, []);

    const handleEnableNotifications = async () => {
        if (!supported) {
            addNotification({ type: 'error', title: t('notifications_unsupported_title'), message: t('notifications_unsupported_message')});
            return;
        }

        const token = await requestNotificationPermission();
        
        // Update permission status from the browser API after the request
        const currentPermission = 'permission' in Notification ? Notification.permission : 'default';
        setPermission(currentPermission);

        if (token) {
            addNotification({ type: 'success', title: t('notifications_enabled_title'), message: t('notifications_enabled_message')});
        } else {
            if (currentPermission === 'denied') {
                addNotification({ type: 'warning', title: t('notifications_blocked_title'), message: t('notifications_blocked_message')});
            }
        }
    };
    
    const getButtonProps = () => {
        if (!supported) {
             return {
                onClick: handleEnableNotifications,
                'aria-label': t('notifications_unsupported_title'),
                title: t('notifications_unsupported_title'),
                icon: <BellOffIcon className="w-5 h-5" />,
                className: "text-gray-400 dark:text-gray-600 cursor-not-allowed"
            };
        }
        switch (permission) {
            case 'granted':
                return {
                    onClick: () => addNotification({ type: 'info', title: t('notifications_enabled_title'), message: t('notifications_enabled_message')}),
                    'aria-label': t('notifications_enabled_title'),
                    title: t('notifications_enabled_title'),
                    icon: <BellIcon className="w-5 h-5 text-[var(--color-accent)]" />,
                    className: "hover:opacity-80"
                };
            case 'denied':
                return {
                    onClick: () => addNotification({ type: 'warning', title: t('notifications_blocked_title'), message: t('notifications_blocked_message')}),
                    'aria-label': t('notifications_blocked_title'),
                    title: t('notifications_blocked_title'),
                    icon: <BellOffIcon className="w-5 h-5" />,
                    className: "text-red-500 cursor-help"
                };
            case 'default':
            default:
                return {
                    onClick: handleEnableNotifications,
                    'aria-label': t('notifications_enable_button'),
                    title: t('notifications_enable_button'),
                    icon: <BellIcon className="w-5 h-5" />,
                    className: "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                };
        }
    };
    
    const buttonProps = getButtonProps();

    return (
        <button
            onClick={buttonProps.onClick}
            className={`transition-colors ${buttonProps.className}`}
            aria-label={buttonProps['aria-label']}
            title={buttonProps.title}
            disabled={!supported}
        >
            {buttonProps.icon}
        </button>
    );
};

export default NotificationBell;
