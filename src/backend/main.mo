import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Text "mo:core/Text";

actor {
  type Question = {
    id : Nat;
    text : Text;
    options : [Text];
    correctIndex : Nat;
  };

  public type PublicQuestion = {
    id : Nat;
    text : Text;
    options : [Text];
  };

  type QuizSession = {
    questions : [Question];
    totalQuestions : Nat;
    correctAnswers : Nat;
    score : Nat;
    startTime : Time.Time;
  };

  type QuizResult = {
    correct : Bool;
    totalQuestions : Nat;
    correctAnswers : Nat;
    score : Nat;
    answerTime : Time.Time;
  };

  module LeaderboardEntry {
    public func compareByScore(entry1 : (Text, Nat), entry2 : (Text, Nat)) : Order.Order {
      Nat.compare(entry2.1, entry1.1);
    };
  };

  let questionBank : [Question] = [
    {
      id = 0;
      text = "Who was the first President of the United States?";
      options = ["George Washington", "Thomas Jefferson", "John Adams", "Benjamin Franklin"];
      correctIndex = 0;
    },
    {
      id = 1;
      text = "What year did the American Civil War begin?";
      options = ["1850", "1861", "1776", "1812"];
      correctIndex = 1;
    },
  ];

  let sessions = Map.empty<Nat, QuizSession>();

  let userScores = List.empty<(Text, Nat)>();

  var nextSessionId = 0;

  public query ({ caller }) func getPublicQuestionBank() : async [PublicQuestion] {
    questionBank.map(
      func(q) {
        {
          id = q.id;
          text = q.text;
          options = q.options;
        };
      }
    );
  };

  public shared ({ caller }) func startQuiz() : async Nat {
    let sessionId = nextSessionId;
    nextSessionId += 1;

    let session : QuizSession = {
      questions = questionBank;
      totalQuestions = questionBank.size();
      correctAnswers = 0;
      score = 0;
      startTime = Time.now();
    };

    sessions.add(sessionId, session);
    sessionId;
  };

  public shared ({ caller }) func submitAnswer(sessionId : Nat, questionId : Nat, selectedIndex : Nat) : async QuizResult {
    let session = switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?s) { s };
    };

    let question = switch (session.questions.find(func(q) { q.id == questionId })) {
      case (null) { Runtime.trap("Question not found") };
      case (?q) { q };
    };

    let correct = question.correctIndex == selectedIndex;
    var newCorrectAnswers = session.correctAnswers;
    var newScore = session.score;

    if (correct) {
      newCorrectAnswers += 1;
      newScore += 10;
    };

    let updatedSession : QuizSession = {
      questions = session.questions;
      totalQuestions = session.totalQuestions;
      correctAnswers = newCorrectAnswers;
      score = newScore;
      startTime = session.startTime;
    };

    sessions.add(sessionId, updatedSession);

    {
      correct;
      totalQuestions = session.totalQuestions;
      correctAnswers = newCorrectAnswers;
      score = newScore;
      answerTime = Time.now();
    };
  };

  public shared ({ caller }) func saveScore(username : Text, score : Nat) : async () {
    userScores.add((username, score));
  };

  public query ({ caller }) func getLeaderboard() : async [(Text, Nat)] {
    userScores.toArray().sort(LeaderboardEntry.compareByScore);
  };
};
