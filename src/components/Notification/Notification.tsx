interface NotificationProps {
    messege: string;
}

export default function Notification({messege}: NotificationProps) {
    return <p>{messege}</p>;
}