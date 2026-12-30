export default function WinnerText({player, winner}: {player: string, winner: string}) {
    if (player == winner) return <div>
       Congratulations! You chose <span className="word2">"{player}"</span>, which most closely aligns with the popular consensus. You have a keen eye for the obvious!
    </div>
    if (player != winner) return <div>
        You chose <span className="word2">"{player}"</span> while most voters picked <span className="word1">"{winner}"</span>. Way to think outside the box!
    </div>
}