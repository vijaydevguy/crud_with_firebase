import React, { useState } from "react";

import { useAuth } from "../hooks/useAuth";
import { useUser } from "../hooks/useUser";

const Form = () => {
  const { signin, signup } = useAuth();
  const { add } = useUser();

  const [name, setName] = useState("");
  const [nameErr, setNameErr] = useState("");
  console.log("name", name);

  const [mail, setMail] = useState("");
  const [mailErr, setMailErr] = useState("");

  const [password, setPassword] = useState("");
  const [passwordErr, setPasswordErr] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordErr, setConfirmPasswordErr] = useState("");

  const [isSignIn, setIsSignIn] = useState(false);

  const handleName = (e) => {
    const value = e.target.value.trim();

    setName(value);

    if (!value) {
      setNameErr("Enter Name");
    } else {
      setNameErr("");
    }
  };

  const handleMail = (e) => {
    const value = e.target.value;

    const validEmail = new RegExp(
      "^[a-zA-Z0-9._:$!%-]+@[a-zA-Z0-9.-]+.[a-zA-Z]$"
    );

    setMail(value);

    if (!value) {
      setMailErr("Enter valid mail");
    } else if (!validEmail.test(value)) {
      setMailErr("Email should end as @gmail.com");
    } else {
      setMailErr("");
    }
  };

  const handlePassword = (e) => {
    const value = e.target.value;

    const validPassword = new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*d)(?=.*[@$!%*?&])[A-Za-zd@$!%*?&]{8,}$"
    );

    setPassword(value);

    if (!value) {
      setPasswordErr("Enter Password");
    } else if (!validPassword.test(value)) {
      setPasswordErr(
        "Password should contain upper case, lower case, letter, numeric, special character"
      );
    } else {
      setPasswordErr("");
    }
  };

  const handleConfirmPassword = (e) => {
    const value = e.target.value;

    setConfirmPassword(value);

    if (!password) {
      setConfirmPasswordErr("Enter Password");
    } else if (!value) {
      setConfirmPasswordErr("Required password before");
    } else if (password != value) {
      setConfirmPasswordErr("Password not matching");
    } else {
      setConfirmPasswordErr("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignIn && !nameErr && !passwordErr && !mailErr) {
      const payload = {
        name: name,
        mail: mail,
        password: password,
        formType: "signin",
      };
      signin(mail, password);
      add(payload);
      console.log("successfully singin");
    } else if (!isSignIn && !nameErr && !passwordErr && !confirmPasswordErr) {
      const payload = {
        name: name,
        mail: mail,
        password: confirmPassword,
        formType: "signup",
      };

      signup(mail, confirmPassword);
      add(payload);
      console.log("successfully singup");
    }
  };

  return (
    <div
      className="container d-flex flex-column align-items-center justify-content-center gap-6 py-12"
      style={{ height: "100vh" }}
    >
      <form
        onSubmit={handleSubmit}
        className="d-flex flex-column col-12  col-lg-6 "
        style={{ gap: "24px" }}
      >
        <h2 className="text-start w-100">{isSignIn ? "Sign In" : "Sign Up"}</h2>
        {/* Name */}
        <div className="form-group">
          <label htmlFor="name">Enter Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => handleName(e)}
            onBlur={(e) => handleName(e)}
          />

          {nameErr && <h2 className="errMsg">{nameErr}</h2>}
        </div>

        {/* {!isSignIn && ( */}
        <div className="form-group">
          {/* Email */}
          <label htmlFor="mail">Enter Email</label>
          <input
            type="text"
            className="form-control"
            id="mail"
            placeholder="Enter email"
            value={mail}
            onChange={(e) => handleMail(e)}
            onBlur={(e) => handleMail(e)}
          />

          {mailErr && <h2 className="errMsg">{mailErr}</h2>}
        </div>
        {/* )} */}

        {/* Password */}
        <div className="form-group">
          <label htmlFor="Password">Password</label>
          <input
            type="password"
            className="form-control"
            id="Password"
            placeholder="Password"
            value={password}
            onChange={(e) => handlePassword(e)}
            onBlur={(e) => handlePassword(e)}
          />
          {passwordErr && <h2 className="errMsg">{passwordErr}</h2>}
        </div>

        {!isSignIn && (
          <div className="form-group">
            {/* confirmPassword */}
            <label htmlFor="ConfirmPassword">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              id="ConfirmPassword"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => handleConfirmPassword(e)}
              onBlur={(e) => handleConfirmPassword(e)}
            />
            {confirmPasswordErr && (
              <h2 className="errMsg">{confirmPasswordErr}</h2>
            )}
          </div>
        )}

        <button type="submit" className="btn btn-primary">
          {isSignIn ? "Sign In" : "Sign Up"}
        </button>

        <div className="d-flex flex-row align-items-center justify-content-center">
          <hr className="w-100 flex-1" />
          <h2 className="text-center  px-3" style={{ fontSize: "16px" }}>
            (Or)
          </h2>
          <hr className="w-100 flex-1" />
        </div>
        {isSignIn ? (
          <p className="text-center">
            Already have an account?{" "}
            <span
              role="button"
              tabIndex={0}
              onClick={() => setIsSignIn(!isSignIn)}
              style={{ textDecoration: "underline", color: "#007bff" }}
            >
              Sign Up
            </span>
          </p>
        ) : (
          <p className="text-center">
            Don't have an account?{" "}
            <span
              role="button"
              tabIndex={0}
              onClick={() => setIsSignIn(!isSignIn)}
              style={{ textDecoration: "underline", color: "#007bff" }}
            >
              Sign In
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Form;
