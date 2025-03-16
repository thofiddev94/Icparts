export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <div>Hello this admin</div>
            {children}
        </section>
    );
}