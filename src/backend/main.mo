import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Bool "mo:core/Bool";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Fallback types for missing custom types
  public type ActivityLogEntry = {
    activityType : Text;
    quantity : Nat;
    auraPoints : Int;
    timestamp : Int;
  };

  public type UserProfile = {
    username : Text;
    createdAt : Int;
  };

  public type Achievement = {
    id : Nat;
    title : Text;
    description : Text;
    points : Nat;
    unlockedAt : Int;
  };

  public type FocusSession = {
    duration : Nat;
    auraPoints : Int;
    timestamp : Int;
  };

  public type Challenge = {
    id : Nat;
    name : Text;
    description : Text;
    target : Nat;
    reward : Int;
  };

  public type Streaks = {
    dailyStreak : Nat;
    noNegativeStreak : Nat;
    challengeStreak : Nat;
  };

  public type LeaderboardEntry = {
    id : Principal;
    username : Text;
    totalAura : Int;
  };

  public type AuraStats = {
    morning : Int;
    afternoon : Int;
    night : Int;
  };

  public type AchievementType = {
    id : Nat;
    name : Text;
    description : Text;
  };

  public type ChallengeProgress = {
    challengeId : Nat;
    progress : Nat;
    completed : Bool;
  };

  public type Title = {
    id : Nat;
    name : Text;
    description : Text;
  };

  module LeaderboardEntry {
    public func compare(entry1 : LeaderboardEntry, entry2 : LeaderboardEntry) : Order.Order {
      Int.compare(entry2.totalAura, entry1.totalAura);
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let activityLogs = Map.empty<Principal, [ActivityLogEntry]>();
  let focusSessions = Map.empty<Principal, [FocusSession]>();
  let achievements = Map.empty<Principal, [Achievement]>();
  let challenges = Map.empty<Principal, [[Challenge]]>();
  let challengeProgress = Map.empty<Principal, [ChallengeProgress]>();
  let streaks = Map.empty<Principal, Streaks>();

  let activityPoints = Map.fromIter(
    [
      ("podcast", 500),
      ("lecture", 50),
      ("question", 1),
      ("test", 250),
      ("uploadShort", 25),
      ("gamingVideo", 150),
      ("devWork", 500),
      ("moneyEarned", 150000),
      ("fap", -5000),
      ("gaming", -500),
      ("shorts", -50),
      ("reels", -500),
      ("tmkoc", -5),
    ].values(),
  );

  // Helper function to check if user is registered
  func requireRegisteredUser(caller : Principal) {
    if (not userProfiles.containsKey(caller)) {
      Runtime.trap("Unauthorized: User must be registered");
    };
  };

  // Authorization queries for the frontend
  public query ({ caller }) func isRegistered() : async Bool {
    userProfiles.containsKey(caller);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };
};
