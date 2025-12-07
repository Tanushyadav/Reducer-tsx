import { useReducer } from "react";

interface FormState {
  name: string;
  email: string;
}

type Action =
  | { type: "update_name"; payload: string }
  | { type: "update_email"; payload: string }
  | { type: "reset" };

// Initial state
const initialState: FormState = {
  name: "",
  email: "",
};

// Reducer
function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "update_name":
      return { ...state, name: action.payload };
    case "update_email":
      return { ...state, email: action.payload };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function FormWithReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Simple validation
  const nameError =
    state.name.trim().length < 2 ? "Name must be at least 2 characters." : "";
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email);
  const emailError = !emailValid ? "Invalid email format." : "";

  const isValid = !nameError && !emailError;

  return (
    <div className="form-container">
      <h2>UsedReducer Form Handling</h2>

      {/* Name */}
      <div className="input-field">
        <label>Name</label>
        <input
          type="text"
          value={state.name}
          onChange={(e) =>
            dispatch({ type: "update_name", payload: e.target.value })
          }
          className={nameError ? "input-error" : ""}
          placeholder="Enter name"
        />
        {nameError && <small className="error-text">{nameError}</small>}
      </div>

      {/* Email */}
      <div className="input-field">
        <label>Email</label>
        <input
          type="email"
          value={state.email}
          onChange={(e) =>
            dispatch({ type: "update_email", payload: e.target.value })
          }
          className={emailError ? "input-error" : ""}
          placeholder="Enter email"
        />
        {emailError && <small className="error-text">{emailError}</small>}
      </div>

      {/* Buttons */}
      <div className="form-actions">
        <button disabled={!isValid}>Submit</button>
        <button type="button" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </div>

      {/* Live Preview */}
      <div className="preview">
        <h3>Live Preview</h3>
        <p><strong>Name:</strong> {state.name || "—"}</p>
        <br></br>
        <p><strong>Email:</strong> {state.email || "—"}</p>
      </div>
    </div>
  );
}
