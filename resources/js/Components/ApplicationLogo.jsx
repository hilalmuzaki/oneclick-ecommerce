
const appName = import.meta.env.VITE_APP_NAME || 'One Click Ecommerce';

export default function ApplicationLogo({ className = "", ...props }) {
    return (
        <img
            {...props}
            src="/images/logo-pasar-mahasiswa.webp"
            title={$appName}
            alt={$appName}
            className={className}
        />
    );
}
