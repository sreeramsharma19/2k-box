import React from "react";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const newsItems = [
  {
    img: "https://www.gamereactor.eu/media/10/ghosttsushima_3201043b.png",
    category: "Ghost Of Tsushima",
    date: "August 21, 2025",
    title: "Experience the Epic Samurai Adventure in Ghost of Tsushima Director's Cut",
  },
  {
    img: "https://static1.srcdn.com/wordpress/wp-content/uploads/2021/12/uncharted-4-lost-legacy-standalone-versions.jpeg",
    category: "Uncharted",
    date: "August 14, 2025",
    title: "Join Nathan Drake in an Action-Packed Treasure Hunt in the Uncharted Movie",
  },
  {
    img: "https://rockstarintel.com/wp-content/uploads/2024/03/GTA-VI-article-image-illustration-2.webp",
    category: "GTA Online",
    date: "may 26, 2026",
    title: "GTA 6 Revealed: First Look at Vice City in the Upcoming Blockbuster",
  },
  {
    img: "https://clan.fastly.steamstatic.com/images/43315363/0fcdf6cd15da186334e78ad6302908afddb25566_400x225.jpg",
    category: "The Last of Us Part III",
    date: "September 2, 2022.",
    title: "The Last of Us Part III teases an emotional journey of survival, vengeance, and hope in a broken world.",
  },
  {
    img: "https://www.vice.com/wp-content/uploads/sites/2/2024/12/elden-ring-night-reign-feature-waypoint.jpg",
    category: "Elden Ring: Shadow of the Erdtree",
    date: "February 25, 2022.",
    title: "The Lands Between expand once more — Elden Ring: Shadow of the Erdtree brings fresh challenges and breathtaking lore.",
  },
  {
    img: "https://static1.thegamerimages.com/wordpress/wp-content/uploads/2025/07/woman-in-wuchang-fallen-feathers-placing-her-sword-against-her-arm.jpg",
    category: "Wuchang: Fallen Feathers",
    date: "July 24, 2025.",
    title: "Step into the dark myths of ancient China as Wuchang: Fallen Feathers unveils new gameplay and haunting visuals.",
  },

];

function MainPage() {
  return (
    <>
      {/* Hero Section */}
      <div style={{ marginTop: '55px' }} className="container text-center">
        <div className="row align-items-center">
          {/* Left column - image */}
          <div className="col p-0">
            <img
              src="https://images.alphacoders.com/976/976234.png"
              alt="Full Fit"
              className="img-fluid w-100"
              style={{ height: "90vh", objectFit: "cover" }}
            />
          </div>

          {/* Right column - content */}
          <div className="col d-flex flex-column justify-content-center align-items-start p-3">
            <img
              className="rounded"
              style={{ height: '73vh' }}
              src="https://hips.hearstapps.com/hmg-prod/images/red-dead-redemption-2-1548236578.jpg?crop=0.5625xw:1xh;center,top&resize=1200:*"
              alt=""
            />
            <h5 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, marginTop: '2px' }} className="text-light">
              Red Dead Redemption 2
            </h5>
            <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }} className="text-light">
              Watch Trailer 2 Now
            </h2>
            <button
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }}
              type="button"
              className="btn btn-lg btn-custom"
            >
              Learn more
            </button>
          </div>
        </div>
      </div>

      {/* Newswire Section */}
      {/* Newswire Section */}
      <div className="container mt-5">
        <h1 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }} className="text-light text-start mb-4">
          Newswire
        </h1>
        <div className="row g-4">
          {newsItems.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card bg-dark text-light h-100 border-0 shadow-lg news-card">
                <img
                  src={item.img}  // <-- use item.img here
                  className="card-img-top"
                  alt={item.title}
                  style={{ objectFit: "cover", height: "200px" }}
                />
                <div className="card-body">
                  <small className="text-secondary">
                    {item.category} &nbsp; {item.date}
                  </small>
                  <h5 className="card-title mt-2">{item.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* Optional CSS for hover effect */}
      <style jsx>{`
        .news-card:hover {
          transform: translateY(-5px);
          transition: 0.3s ease;
        }
      `}</style>
      <button
        className="
    text-light
    border-b-2 border-[#FFA500]
    hover:bg-[#FFA500] hover:text-black
    transition-colors duration-300
    px-4 py-2 rounded
    font-inter-700 mt-5
  "
      >
        View More
      </button>

      <div className="container mt-5">
        <div className="row">
          <div className="col">
            <a
              href="https://www.youtube.com/watch?v=mrT5q5xXb7Y"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                style={{ height: "500px", width: "1200px" }}
                className="rounded img-hover"
                src="https://gamegator.net/_next/image?url=https%3A%2F%2Fimages.gamegator.net%2Far1oqw&w=1920&q=75"
                alt="Spider-Man Trailer"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="container mt-5">
        <div className="row text-center align-items-center">
          <div className="col">
            <img
              src="https://media-rockstargames-com.akamaized.net/rockstargames-newsite/img/global/games/fob/1280/GTAOnline.jpg"
              alt="GTA Online"
              className="img-fluid rounded shadow transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
            />
          </div>
          <div className="col">
            <img
              className="rounded transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
              src="https://www.igrandtheftauto.com/content/images/gtav-box-art-1280x1580.jpg"
              alt=""
            />
          </div>
          <div className="col">
            <img
              style={{ height: "337px" }}
              className="rounded transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
              src="https://upload.wikimedia.org/wikipedia/en/thumb/a/a7/Red_Dead_Redemption.jpg/250px-Red_Dead_Redemption.jpg"
              alt=""
            />
          </div>
          <div className="col">
            <img
              style={{ height: "337px" }}
              className="rounded transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
              src="https://www.ireddead.com/content/images/red-dead-redemption-2-box-art-1280x1580.jpg?etag=68892d1f"
              alt=""
            />
          </div>
        </div>
      </div>
      <button
        className="
    text-light
    border-b-2 border-[#FFA500]
    hover:bg-[#FFA500] hover:text-black
    transition-colors duration-300
    px-4 py-2 rounded
    font-inter-700 mt-5
  "
      >
        View More
      </button>

      <div className="mt-5  flex flex-col justify-center items-center animate-fade-in-up">
        <img
          src="logo.png.png"
          alt="Logo"
          style={{ height: "35px" }}
          className="rounded mb-2 animate-bounce-slow"
        />
        <h3
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, marginTop: '20px', color: 'rgba(132, 127, 127, 0.73)' }}
          className=" text-center"
        >
          Subscribe to the 2k Box Email List
        </h3>
      </div>

      <style jsx>{`
  @keyframes fade-in-up {
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
  }

  @keyframes bounce-slow {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
  .animate-bounce-slow {
    animation: bounce-slow 2s infinite;
  }
`}</style>
      <p style={{ color: 'rgba(132, 127, 127, 0.73)' }}>Sign up for our email newsletter to get info on game  <br /> announcements and updates, details on special events and offers,<br /> and more from Rockstar Games and our affiliates.</p>
      


    </>
    
  );
}

export default MainPage;




