import home from "../../assets/screenshots/movie-ticket-home.webp";
import seats from "../../assets/screenshots/movie-ticket-seats.webp";
import type { Feature } from "../types";

export default {
  kind: "feature",
  layout: "portrait",
  title: "Movie Ticket Booking Webapp",
  page: 12,
  coverLine: "Find a movie, pick your seats and book, all in the browser.",
  headline: { todo: "feature headline" },
  summary:
    "A full-stack web app for browsing movies, selecting seats and completing bookings, with a React frontend and a Java HttpServer backend.",
  credit:
    "Built by a team of five for a UGA software engineering course. Jason built most of the booking and seat selection, plus the receipt page and password reset.",
  problem: { todo: "the problem, in Jason's words" },
  // TODO(Jason): this is a draft based on the project's code. Rewrite it in your own words.
  decision: {
    title: "two people, one seat",
    body: [
      "Two people can have the same seat map open and pick the same seat. The app doesn't hold a seat while someone decides, so the server has to settle it when an order arrives.",
      "Jason's booking code checks the seats again just before payment. If one has been sold, the server turns the order down and says which seats are gone. The page then reloads the seat map and keeps the buyer's other choices.",
      "The tickets in an order are saved together or not at all, so nobody ends up with half their seats. Behind that, a database rule lets each seat be sold only once per showtime.",
    ],
  },
  result: { todo: "the result" },
  pullQuote: { todo: "pull quote from Jason" },
  screenshots: [
    {
      src: home,
      alt: "The movie app's home page: a search box, genre and date filters, and a row of four movie posters with their showtimes below.",
      caption: "The home page, with search, filters and showtimes for each movie.",
      width: 1600,
      height: 1040,
    },
    {
      src: seats,
      alt: "The seat selection page: three child tickets chosen, seats C3, C4 and C5 highlighted on a map of four rows of eight, and a total of $24.",
      caption: "Seat selection: choose the tickets, then pick a seat for each one.",
      width: 1440,
      height: 1151,
    },
  ],
  specs: [
    { label: "Stack", value: "React, Java HttpServer" },
    { label: "Built", value: "Summer 2026" },
  ],
  skills: ["React", "Java HttpServer"],
  links: { demo: { todo: "demo link" }, code: { todo: "code link" } },
} satisfies Feature;
