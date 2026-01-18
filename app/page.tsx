import EventCard from "@/components/Eventcard";
import ExploreBtn from "@/components/Explorebtn";
import { events } from "@/lib/constants";

interface HomeProps {
  /* props here */
}

const Home = ({ }: HomeProps) => {
  return (
    <section>
      <h1 className="text-center">The Hub For Every Dev <br /> Events You Musn't Miss</h1>
      <p className="text-center mt-5">Hackathons , Meetups , Conferences , All In One Place</p>
      <ExploreBtn />
      <div className="mt-10 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title} >
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;