export default function handler(req, res) {
  res.status(200).json({
    games: [
      { home: "Molinense", away: "UCAM Murcia B" },
      { home: "Time A", away: "Time B" }
    ]
  });
}
