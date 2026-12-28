export default function WinnerText({player, winner}: {player: string, winner: string}) {
    if (player == winner) return <div>
        You chose {player},
    </div>
    if (player != winner) return <div>
        You chose <span className="word1">"{player}"</span> while most voters picked <span className="word2">"{winner}"</span>. Way to think outside the box!
    </div>
}