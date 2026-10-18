// This is the event in detail page

import { notFound  } from "next/navigation";
import { cosmic } from "@/lib/cosmic";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function EventDetailPage({ params }: Props) {

    const { slug } = await params;
    
    const {objects : event } = await cosmic.objects
    .find({ type: 'events', slug : slug})
    .depth(1)
    .props('title,slug,metadata,description,location')
    .limit(1);

    if (!event) notFound();

    return ( // need to center the card and make it responsive, also add a back button to the events page
        <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black">
            <div className="flex flex-col max-w-md justify-normal bg-zinc-50 font-sans dark:bg-black p-8">
                <Link href="/events" className="mb-4 text-xs text-justify font-semibold leading-8 text-zinc-600 dark:text-zinc-400">
                    <svg 
                        xmlns="http://w3.org" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        strokeWidth={2} 
                        stroke="currentColor" 
                        className="w-5 h-5"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                </Link>
                <h1 className="text-center text-xl">{event[0].title}</h1>
                <img className="w-full max-w-md h-auto" src={event[0].metadata.poster.imgix_url} alt={event[0].title} />
                <p>Date: {event[0].metadata.event_date}</p>
                <p>Description: {event[0].metadata.description}</p>
                <p>Location: {event[0].metadata.location}</p> 
            </div>
        </div>
    );
}