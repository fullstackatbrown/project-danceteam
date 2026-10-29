function Photo({image, subtitle}) {
    return (
        <div>
            <img src={image} alt={subtitle} />
            <h3>{subtitle}</h3>
        </div>
    )
}

export default function Photo1Page() {
    return (
        <main className="content-width py-10">
            <Photo image="/dance.svg" subtitle="Dance" />
        </main>
    )
}
