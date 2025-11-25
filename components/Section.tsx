export default function Section({
    title,
    children,
    id,
    className = "",  // Allow passing custom classes for additional styling
}: {
    title: string;
    children: React.ReactNode;
    id?: string;
    className?: string;  // Optional className prop
}) {
    return (
        <section id={id} className={`max-w-5xl mx-auto px-6 py-10 ${className}`}>

            <h2 className="text-3xl font-bold mb-6">{title}</h2>
            <div className="text-gray-300 leading-relaxed">{children}</div>
        </section>
    );
}

