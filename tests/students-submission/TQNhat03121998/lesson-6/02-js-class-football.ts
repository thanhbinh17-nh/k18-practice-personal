interface Player {
    playerName: string;
    position: string;
    number: number;
};
let player1: Player = { playerName: 'Leo Messi', position: 'Striker', number: 10 };
let player2: Player = { playerName: 'C.Ronaldo', position: 'Striker', number: 7 };
let player3: Player = { playerName: 'NeymarJr', position: 'Striker', number: 11 };

class Team {
    teamName: string;
    players: Player[];

    constructor(teamName: string) {
        this.teamName = teamName;
        this.players = [];
    };

    //Phương thức addPlayer để thêm cầu thủ vào đội
    addPlayer(player: Player): void {
        this.players.push(player);
    };

    //Phương thức listPlayer để liệt kê toàn bộ cầu thủ trong đội
    listPlayer() {
        console.log(`Tên đội: ${this.teamName}`);
        console.log('Các thành viên gồm:');
        console.log('');
        for (let i = 0; i < this.players.length; i++) {
            console.log(`Tên: ${this.players[i].playerName}`);
            console.log(`Vị trí: ${this.players[i].position}`);
            console.log(`Số áo: ${this.players[i].number}`);
            console.log('');
        };
    };
};
let team1 = new Team('FC thú đẻo');
team1.addPlayer(player1);
team1.addPlayer(player2);
team1.addPlayer(player3);
team1.listPlayer();