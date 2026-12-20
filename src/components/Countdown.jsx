
import React, { useEffect, useState, useRef } from "react";
import "./Countdown.css";
import weddingSong from "../assets/song.mp3";

export default function Countdown({ weddingDate }) {
const [isOpening, setIsOpening] = useState(false);
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showInvitation, setShowInvitation] = useState(false);

    // Open Invitation and Play Song
   const openInvitation = async () => {
    const audio = audioRef.current;

    try {
        await audio.play();
        setIsPlaying(true);
    } catch (error) {
        console.log("Song could not play:", error);
    }

    setIsOpening(true);

    setTimeout(() => {
        setShowInvitation(true);
    }, 1800);
};

    // Calculate Countdown
    const calculateTime = () => {
        const targetDate = new Date(weddingDate).getTime();
        const currentDate = new Date().getTime();
        const difference = targetDate - currentDate;

        if (difference <= 0) {
            return {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
                completed: true
            };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
            completed: false
        };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTime);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTime());
        }, 1000);

        return () => clearInterval(timer);
    }, [weddingDate]);

    return (
        <>
            <audio
                ref={audioRef}
                src={weddingSong}
                loop
                preload="auto"
            />

            {!showInvitation ? (

    <div className={`open-invitation ${isOpening ? "opening" : ""}`}>

    <div className="letter-box">


        <div className="envelope-back"></div>

        <div className="letter-paper">

            <p className="open-save-label">
                YOU ARE CORDIALLY INVITED
            </p>

            <div className="open-flower">❀</div>

            <h2>Wedding Invitation</h2>

            <p className="open-together">
                Together with our families
            </p>

            <h1>Athira</h1>

            <span className="open-and">&</span>

            <h1>Sreelekh</h1>

            <div className="open-divider">
                ❀ ❀ ❀
            </div>

            <p className="open-date">
                Monday, 28 December 2026
            </p>


        </div>

 
        <div className="envelope-front"></div>


        <div className="envelope-flap"></div>


        <div className="envelope-seal">A ♥ S</div>


<button
    className="open-button"
    onClick={openInvitation}
    disabled={isOpening}
>
    {isOpening ? "Opening..." : "Open Invitation 💌"}
</button>
    </div>

</div>

) : (

                <div className="wedding-page">

                    <div className="couple-section">

                        <p className="save-label">SAVE THE DATE</p>

                        <p className="welcome-text">
                            Together with our families
                        </p>

                        <p className="invitation-heading">
                            THE WEDDING OF
                        </p>

                        <div className="name-details">

                            <p className="person-label">BRIDE</p>
                            <h1 className="couple-names">Athira</h1>

                            <span className="and-label">&</span>

                            <p className="person-label">GROOM</p>
                            <h1 className="couple-names">Sreelekh</h1>

                        </div>

                        <p className="couple-message">
                            Two hearts, one beautiful journey.
                            We warmly invite you to celebrate
                            our special day.
                        </p>

                        <div className="flower-divider">
                            ❀ ❀ ❀
                        </div>

                    </div>


                    <div className="countdown-container text-center">

                        <h2>Counting Down to Our Big Day</h2>

                        {timeLeft.completed ? (

                            <h3 className="wedding-started">
                                Our Wedding Day Has Arrived!
                            </h3>

                        ) : (

                            <div className="countdown-boxes">

                                <div className="time-box">
                                    <h1>{timeLeft.days}</h1>
                                    <p>Days</p>
                                </div>

                                <div className="time-box">
                                    <h1>{timeLeft.hours}</h1>
                                    <p>Hours</p>
                                </div>

                                <div className="time-box">
                                    <h1>{timeLeft.minutes}</h1>
                                    <p>Minutes</p>
                                </div>

                                <div className="time-box">
                                    <h1>{timeLeft.seconds}</h1>
                                    <p>Seconds</p>
                                </div>

                            </div>

                        )}

                    </div>

                    <div className="wedding-details">

                        <h2>Wedding Ceremony</h2>

                        <div className="detail-item">
                            <span>❀</span>
                            <h3>Monday, 28 December 2026</h3>
                            <p>Wedding Date</p>
                        </div>

                        <div className="detail-item">
                            <span>◷</span>
                            <h3>12:00 PM - 12:30 PM</h3>
                            <p>Muhurtham</p>
                        </div>

                        <div className="detail-item">
                            <span>⌖</span>
                            <h3>Our Residence</h3>
                            <p>
                               SreeLakshmi,
                               kallulathil,(PO)Vadakumbad
                            </p>
                        </div>

                    </div>

                    <div className="evening-section">

                        <h2>Evening Function</h2>

                        <p>Sunday, 27 December 2026</p>

                        <h3>4:00 PM - 9:00 PM</h3>

                        <p>Our Residence</p>

                    </div>

                    <div className="wedding-footer">

                        <div className="flower-divider">
                            ❀ ❀ ❀
                        </div>

                        <h2>With Love</h2>

                        <p>
                            Your presence will make our
                            special day more memorable.
                        </p>

                        <h3>Athira & Sreelekh</h3>

                    </div>

                </div>

            )}
        </>
    );
}
