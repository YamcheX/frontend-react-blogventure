import React from "react";
import {useForm} from "react-hook-form";

function NewPost() {
    const {register, handleSubmit} =useForm();
    function handleFormSubmit(data) {
        console.log(data);
    }
    return(
        <>
            <h3>Post toevoegen</h3>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
                <label htmlFor="title">
                    Titel
                    <input
                        type="text"
                        id="title"
                        {...register("title")}
                    />
                </label>

                <label htmlFor="subtitle">
                    Subtitle
                    <input type="text"
                           id="subtitle"
                           {...register("subtitle")}
                    />
                </label>

                <label htmlFor="full-name">
                    Naam en achternaam
                    <input type="text"
                           id="full-name"
                           {...register("full-name")}
                    />
                </label>

                <label htmlFor="new-blogpost">
                    Blogpost
                    <textarea
                        id="new-blogpost"
                        cols="30"
                        rows="10"
                        {...register("blogpost")}
                    />

                </label>
                <button type="submit">
                    Toevoegen
                </button>
            </form>

        </>
    );
}
export default NewPost;
