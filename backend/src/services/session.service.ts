import crypto from "crypto";

type Session = {
  userId: number;
  email: string;
};

const sessions = new Map<string, Session>();

export const createSession = (
  userId: number,
  email: string
) => {

  const sessionId =
    crypto.randomUUID();

  sessions.set(
    sessionId,
    {
      userId,
      email,
    }
  );
console.log(sessions)
  return sessionId;

};

export const getSession = (
  sessionId: string
) => {

  return sessions.get(
    sessionId
  );

};

export const deleteSession = (
  sessionId: string
) => {

  sessions.delete(
    sessionId
  );

};