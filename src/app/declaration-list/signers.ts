// Declaration List data — first name, last name, state only (never email/ZIP).
// Built from CommonGround_SignersMaster.csv (as of 2027-01-02): only signers who
// set consent_public_list and have not unsubscribed; de-duplicated; names
// normalized to standard capitalization. This module is bundled into the page at
// build time — it is NOT served as a standalone file.
//
// HIDDEN PAGE: /declaration-list/ is noindex, not in the nav, and not in the
// sitemap. On a static site that still means "reachable by anyone with the URL,"
// so this carries real names only because every person here consented to public
// listing (name + state). Regenerate from the signer master when publishing.

export type Signer = { first: string; last: string; state: string };

export const AS_OF = "January 2, 2027";

export const SIGNERS: Signer[] = [
  { first: "Shari", last: "Abramowitz", state: "Massachusetts" },
  { first: "Sara", last: "Axelrod", state: "Massachusetts" },
  { first: "Fatima", last: "Aydin", state: "Massachusetts" },
  { first: "Daniel", last: "Bulfer", state: "Colorado" },
  { first: "Alan", last: "Campion", state: "Texas" },
  { first: "Bob", last: "Chatham", state: "Rhode Island" },
  { first: "Connie", last: "Corson", state: "Maryland" },
  { first: "Marcy", last: "Crary", state: "Massachusetts" },
  { first: "Chris", last: "Daly", state: "Massachusetts" },
  { first: "Laura", last: "Englander", state: "Massachusetts" },
  { first: "Barbe", last: "Ennis-Abramo", state: "Massachusetts" },
  { first: "Stephanie", last: "Garrett", state: "Pennsylvania" },
  { first: "Steve", last: "Gilzow", state: "Michigan" },
  { first: "Les", last: "Gore", state: "Massachusetts" },
  { first: "Douglas", last: "Hall", state: "Massachusetts" },
  { first: "Rob", last: "Harris", state: "Oregon" },
  { first: "Dana", last: "Holland", state: "Massachusetts" },
  { first: "Robert", last: "Holland", state: "Maine" },
  { first: "Rick", last: "Hornick", state: "Massachusetts" },
  { first: "Joanna", last: "Jordan", state: "New York" },
  { first: "Alan", last: "Kleeman", state: "Florida" },
  { first: "Lori", last: "Kollmeier", state: "New York" },
  { first: "Kathy", last: "Kram", state: "New Jersey" },
  { first: "Larry", last: "Kutner", state: "Massachusetts" },
  { first: "Linda", last: "Kutner", state: "Massachusetts" },
  { first: "Cindy", last: "Landis", state: "California" },
  { first: "Cheryl", last: "Lanham", state: "Ohio" },
  { first: "Barbara", last: "Lietzke", state: "Massachusetts" },
  { first: "Keith", last: "Lietzke", state: "Massachusetts" },
  { first: "Lauren", last: "Lietzke", state: "Massachusetts" },
  { first: "Mia", last: "Lietzke", state: "Vermont" },
  { first: "Chris", last: "Mays", state: "Ohio" },
  { first: "Floyd", last: "Mays", state: "Ohio" },
  { first: "Steve", last: "McGuire", state: "Massachusetts" },
  { first: "Vikram", last: "Nandiwada", state: "Massachusetts" },
  { first: "Rachel", last: "Nardin", state: "Massachusetts" },
  { first: "Joan", last: "Nduka", state: "Massachusetts" },
  { first: "Adam", last: "Nussenbaum", state: "Massachusetts" },
  { first: "Marie", last: "Osborne", state: "Florida" },
  { first: "Phil", last: "Phoenix", state: "New York" },
  { first: "Annia", last: "Polaczek", state: "California" },
  { first: "Zain", last: "Reza", state: "Connecticut" },
  { first: "Sandy", last: "Rivlin", state: "Massachusetts" },
  { first: "John", last: "Romancier", state: "Massachusetts" },
  { first: "Dan", last: "Rome", state: "Massachusetts" },
  { first: "Alicia", last: "Schlussel", state: "Ohio" },
  { first: "Bryan", last: "Schlussel", state: "Ohio" },
  { first: "Cindy", last: "Shulak-Rome", state: "Massachusetts" },
  { first: "Cameron", last: "Silloway", state: "Vermont" },
  { first: "Josh", last: "Solomon", state: "California" },
  { first: "Rick", last: "Solomon", state: "New York" },
  { first: "Laury", last: "Sorensen", state: "Massachusetts" },
  { first: "Mark", last: "Sorensen", state: "Massachusetts" },
  { first: "Judy", last: "Starr", state: "Massachusetts" },
  { first: "Joan", last: "Sullivan", state: "Ohio" },
  { first: "Matthew", last: "Sullivan", state: "California" },
  { first: "Mike", last: "Sullivan", state: "Ohio" },
  { first: "Cliff", last: "Utstein", state: "Massachusetts" },
  { first: "Laurie", last: "Utstein", state: "Massachusetts" },
  { first: "Dan", last: "Walters", state: "Ohio" },
];
