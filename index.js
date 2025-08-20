
const drumElement = [
    ["Q", ["Heater-1", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3"]],
    ["W", ["Heater-2", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3"]],
    ["E", ["Heater-3", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3"]],
    ["A", ["Heater-4", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3"]],
    ["S", ["Clap", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3"]],
    ["D", ["Open-HH", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3"]],
    ["Z", ["Kick-n'-Hat", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3"]],
    ["X", ["Kick", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3"]],
    ["C", ["Closed-HH", "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3"]]
];

function Header() {
    return <h1>Interactive drum</h1>;
}

function Footer() {
    return <div>made by Améluc A.</div>;
}

function DrumPad({ element, onPadClick }) {
    function handleClick(audioId, soundName) {
        const audio = document.querySelector(`#${audioId}`);
        audio.play();
        onPadClick(soundName);
    }

    React.useEffect(
        () => {
            function handleKeyPress(event) {
                const keyPressed = event.key;
                const matchedElement = element.find((e) => e[0] == keyPressed || e[0].toLowerCase() == keyPressed);
                if (matchedElement) {
                    handleClick(matchedElement[0], matchedElement[1][0]);
                };
            };
            document.addEventListener("keydown", handleKeyPress);

            return () => {
                document.removeEventListener("keydown", handleKeyPress);
            };
        },
        [element]
    );

    return (<>
		{
			element.map(
				(e) => {
					const parentInnerText = e[0];
					const audioName = e[1][0];
					const audioSrc = e[1][1];

					return (
						<button className="drum-pad" id={audioName} onClick={() => handleClick(parentInnerText, audioName)} key={parentInnerText}>
							<audio className="clip" id={parentInnerText} src={audioSrc} type="audio/mpeg" />
							{parentInnerText}
						</button>
					)
				}
			)
		}
    </>);
}

function DrumMachine() {
    const [ display, setDisplay ] = React.useState("");

    function handleDisplay(soundName) {
        setDisplay(soundName);
    }

    return (
        <>
            <div id="drum-machine">
                <div id="display">{display}</div>
                <DrumPad element={drumElement} onPadClick={handleDisplay} />
            </div>
        </>
    );
}

function App() {
    return (
        <>
            <Header />
            <DrumMachine />
            <Footer />
        </>
    );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
