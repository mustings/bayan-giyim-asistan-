export interface ChatTurn {
  role: "user" | "model";
  text: string;
}
