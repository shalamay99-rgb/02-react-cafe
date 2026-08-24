interface notificationProps {
    massege: string;
}

export default function Notification({massege}: NotificationProps) {
    return <p>{massege}</p>;
}