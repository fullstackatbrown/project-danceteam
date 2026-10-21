function ImageCard({image, event, onCardClick}) {
    return {
        <button onClick={onCardClick}>{image}</button>
        <h2>{event}</h2>
    }
}

function HandleClick({imageId}) {
    redirect to imageId gallery website idk
}

<h1>Gallery</h1>
    <div>
        <div><ImageCard image=whateverImage event=whatevername onCardClick=HandleClick(imageId) /></div>
        <div><ImageCard image=whateverImage event=whatevername onCardClick=HandleClick(imageId) /></div>
        <div><ImageCard image=whateverImage event=whatevername onCardClick=HandleClick(imageId) /></div>
    </div>