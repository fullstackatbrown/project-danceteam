import { cosmic } from '@/lib/cosmic';

import Link from 'next/link';

export default async function EventsPage(limit : number = 10){
    const data = await cosmic.objects
    .find({ type : 'events'})
    .props('title,slug,metadata,description,location')
    .limit(limit)
    .depth(1);

    return ( // simple visualization of the events data to be changed with designer input
        <div className="flex flex-col items-center gap-4 pt-10">
            {data.objects.map((event) => (
                <Link key={event.slug} href={`/events/${event.slug}`} className="border max-w-xl p-4 rounded-md"> 
                    <h2>{event.title}</h2>
                    <img className="w-full max-w-sm h-auto" src={event.metadata.poster.imgix_url} alt={event.title} />
                    <p>{event.metadata.description}</p>
                    <p>Date: {event.metadata.event_date}</p>
                    <p>Location: {event.metadata.location}</p>
                </Link> 
            ))}
        </div>
    )
}

