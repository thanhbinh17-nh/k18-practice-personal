class Player {
    playerName: string;
    playerNumber: number;
    role: string;
    constructor(playerName: string, playerNumber: number, role: string) {
        this.playerName = playerName;
        this.playerNumber = playerNumber;
        this.role = role;
    }
}

class Team {
    name: string;
    players: Player[];

    constructor(name: string) {
        this.name = name;
        this.players = [];
    };

    addPlayer(player: Player) {
        this.players.push(player);
        console.log(player)
    };
    listPlayer() {
        return this.players;
    }
}

const player1 = new Player("Dat", 10, "Forward");
const player2 = new Player("Nam", 7, "Midfielder");
const player3 = new Player("Minh", 1, "Goalkeeper");

const team1 = new Team("Vietnam");

team1.addPlayer(player1);
team1.addPlayer(player2);
team1.addPlayer(player3);

console.log(team1.listPlayer());
