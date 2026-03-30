import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Order "mo:core/Order";

actor {
  type LeaderboardEntry = {
    player : Text;
    score : Nat;
    difficulty : Text;
    timestamp : Time.Time;
  };

  module LeaderboardEntry {
    public func compare(entry1 : LeaderboardEntry, entry2 : LeaderboardEntry) : Order.Order {
      Int.compare(entry2.score, entry1.score);
    };
  };

  let leaderboard = Map.empty<Text, LeaderboardEntry>();

  public shared ({ caller }) func submitScore(player : Text, score : Nat, difficulty : Text) : async () {
    let entry : LeaderboardEntry = {
      player;
      score;
      difficulty;
      timestamp = Time.now();
    };
    leaderboard.add(player, entry);
  };

  public shared ({ caller }) func clearLeaderboard() : async () {
    leaderboard.clear();
  };

  public query ({ caller }) func getTop10Leaderboard() : async [LeaderboardEntry] {
    leaderboard.values().toArray().sort().sliceToArray(0, Int.min(10, leaderboard.size()));
  };
};
