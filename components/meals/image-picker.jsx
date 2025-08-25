"use client";
import { useRef, useState } from "react";
import classes from "./image-picker.module.css";
import Image from "next/image";
function ImagePicker({ label, name }) {
  const [imagePick, setImagePick] = useState();
  const imageRef = useRef();
  function handlePickingImageclick() {
    imageRef.current.click();
  }
  function handlImagePicking(e) {
    const file = e.target.files[0];
    if (!file) {
      setImagePick(null);
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      setImagePick(fileReader.result);
    };

    fileReader.readAsDataURL(file);
  }
  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>

      <div className={classes.controls}>
        <div className={classes.preview}>
          {!imagePick && <p>No Image is Picked yet!</p>}
          {imagePick && (
            <Image src={imagePick} alt="the image selected by the user" fill />
          )}
        </div>
        <input
          className={classes.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg, image/jpg"
          name={name}
          ref={imageRef}
          onChange={handlImagePicking}
        ></input>
        <button
          type="button"
          className={classes.button}
          onClick={handlePickingImageclick}
        >
          Pick an Image
        </button>
      </div>
    </div>
  );
}

export default ImagePicker;
