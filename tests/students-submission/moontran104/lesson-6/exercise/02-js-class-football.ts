// Bai tap 4

interface Players {
  name: string;
  position: string;
  jerseyNumber: number;
}

class Team {
  name: string;
  players: Players[];

  constructor(name: string) {
    this.name = name;
    this.players = [];
  }

  addPlayer(player: Players): void {
    this.players.push(player);
  }

  listPlayers(): void {
    this.players.forEach(player => {
      console.log(`Player: ${player.name} - Position: ${player.position} - Jersey Number: ${player.jerseyNumber}`);
    });
  }
}

// Test the Team class
const team1 = new Team("Team A")
team1.addPlayer({ name: "Nguyễn Văn Lâm", position: "Tiền đạo", jerseyNumber: 11 });
team1.addPlayer({ name: "Trần Đức Anh", position: "Hậu vệ", jerseyNumber: 3 });
team1.addPlayer({ name: "Bùi Quang Lợi", position: "Thủ môn", jerseyNumber: 21 });
team1.listPlayers();