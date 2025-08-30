import css from "./Mailbox.module.css";

interface IMailbox {
  username: string;
  messages: string[];
}

export default function Mailbox({ username, messages }: IMailbox) {
  return (
    <div className={css.box}>
      <p>Hello {username}</p>
      {messages.length > 0 ? (
        <>
          <p>You have {messages.length} unread messages</p>
          <p>Check your inbox to read them!</p>
          <button>Open inbox</button>
          <div>
            <h4>Messages:</h4>
            <ul className={css.list}>
              {messages.map((msg, i) => (
                <li key={i}>{msg}</li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p>No unread messages</p>
      )}
    </div>
  );
}
