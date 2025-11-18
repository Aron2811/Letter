import React, { useState, useEffect } from 'react';
import apology from '../assets/apology.jpg';
import realize from '../assets/Happy.jpg';
import song from '../assets/song.mp3'; 

const Content = () => {
  const [activeModal, setActiveModal] = useState(null); 


  useEffect(() => {
    const audio = new Audio(song);
    audio.loop = true;

    // Play the song only when this component mounts (i.e., after login)
    audio.play().catch((err) => {
      console.log('Autoplay prevented:', err);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []); // empty dependency array ensures it runs only on mount


  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-6 relative">
      {/* Images */}
      <div className="flex flex-col md:flex-row sm:flex-row gap-6 justify-center items-center">
        <div
          className="text-center hover:cursor-pointer hover:scale-110 transition-transform duration-300"
          onClick={() => setActiveModal('apology')}
        >
          <img src={apology} alt="Apology" className="rounded-2xl w-48 mx-auto" />
          <h2>Apology</h2>
        </div>

        <div
          className="text-center hover:cursor-pointer hover:scale-110 transition-transform duration-300"
          onClick={() => setActiveModal('realize')}
        >
          <img src={realize} alt="Happy" className="rounded-2xl w-48 mx-auto" />
          <h2>Promise</h2>
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 flex justify-center items-center z-50  bg-opacity-40">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md sm:max-w-lg md:max-w-xl shadow-lg relative max-h-[90vh] overflow-y-auto">
            {/* X Button */}
            <button
              className="absolute top-3 right-3 text-gray-700 hover:text-gray-900 text-xl font-bold"
              onClick={() => setActiveModal(null)}
            >
              ×
            </button>

            {/* Modal content based on activeModal */}
            {activeModal === 'apology' && (
              <>
                <h2 className="text-center text-xl font-semibold">Apology</h2>
                <p className="text-center text-gray-700 text-sm leading-relaxed px-2 ">
                  Hello babi ko, Ayoko po mawala ka sakin.. alam ko naman na pagod ka na at nauupos kita.. Im sorry im a bad partner to you.. sorry sa nangyari kanina.. As much as possible alam mo gusto ko masaya lang tayong dalwa, we make happy memories and stuff.. I admit i was very very toxic and controlling, and Iam sorry i am like that but one thing is for sure you made me realize my wrongs, toxic traits etc.. and im willing to change that since i want to be a better person and a better partner to you.. alam ko po na hindi ito yung una na nag sorry at promise ako sayo pero this time i will really really fully reflect to what happened before and earlier today.. I want you to be proud of me and want you to be happy and also realize I am really changing not just as a person but as your partner.. I want you to be my last... ayoko na po maupos ka at ayoko na malungkot ka.. ayoko ng dumagdag sa stress mo sa buhay.. I want to be your safe space.. the one you can vent or rant... I will listen to you without judgement... and I will no longer be mad dahil it takes you like a minute to reply kasi its true why am i getting angry? It's such an immature thing and hindi mo naman po ako iniwan for hours.. and you also gave me permission na i can call you anytime.. why i didnt think of that... But yeah babi ko its really hard for me.. thinking na hindi na kita babi... Ayoko po mangyari yun.. and I know im changing for the better kasi i know its what is right and will make our relationship healthy... Im very overprotective and overloving you to the point na im becoming toxic and its killing our relationship... I dont want that to happen anymore... katulad nung kanta na to ayoko maging ganto tayo.. I want to do everything with you by my side... I got to learn how to love with you. I got to carry my cross with you. Stuck in a riddle and I'm just about to
Figure it out with you. I'm going to tear this city down with you
I'm going Bonnie and Clyde with you..
                </p>
              </>
            )}

            {activeModal === 'realize' && (
              <>
                <h2 className="text-center text-xl font-semibold">Promise</h2>
                <p className="text-center text-gray-700 text-sm sm:*:text- leading-relaxed px-2">
                  Hindi po ako na force or anything para gawin to pero alam kong sobra na akong toxic at alam kong lagi kita nasasaktan at nakakaramdam ka ng indi maganda kasi i am like and for me babi alam ko naman po na yung mga sinasabi mo ay sa ikabubuti ko.. Alam mo babi gusto ko din naman yung healthy relationship na nag lalaro tayo tapos nag de date.. Happy moments lang ba kaya rest assure babi this time i dont want to lose you like completely... remember what i said babi?? I want you to be my last.. I want to grow old with you.. Kaya I promise babi i will not do anything again that will destroy what we have and I will be a mature person.. Iaayon ko sa edad ko yung maturity ko at I will always always understand you kasi I know babi kung gaano ka ka busy at stress sa buhay bakit dumadagdag pa ako... Gusto ko babi masaya lang tayo kaya i wont let you down this time... I want both of us happy and in healthy relationship I want to do it with you by my side I want it to be you... and nung sinabi mo yung isang bagay na alam mong ikakagalit ko in the future.. I know babi hindi ko gagamitin yun against you if totoo man... and naniniwala naman ako sayo na hindi mo ginawa yun kasi you promise me before na dimo kaya yun gawin kahit mag away tayo.. Iloveyou...Imsorry... i will be a better partner to you... afterall my babi we both want a healthy relationship..
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Content;
