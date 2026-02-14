"use client";

import { Mail, Phone } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

function ContactSection() {
    const [state, handleSubmit] = useForm("xbdalynr");

    return (
        <div className="hero min-h-screen flex flex-col gap-16 p-16 md:p-32">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-600">Contact</h1>

            <div className="hero-content flex-col lg:flex-row-reverse gap-16">
                <div className="text-center lg:text-left flex flex-col gap-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex items-center justify-center rounded-full h-8 w-8 bg-gray-950"><Phone/></div>
                        <span>07 75 74 53 19</span>
                    </div>
                     <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex items-center justify-center rounded-full h-8 w-8 bg-gray-950"><Mail/></div>
                        <span>nicolas.ho.pro@gmail.com</span>
                    </div>
                </div>

                <div className="card bg-white opacity-80 w-full max-w-xl shrink-0 shadow-2xl text-gray-950">
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <h1 className="text-2xl md:text-3xl font-bold">Formulaire de contact</h1>
                            <p>Pour en savoir plus, n&apos;hésiter pas à me contacter.</p>
                        
                            <fieldset className="fieldset text-white">
                                <label className="label" htmlFor="email">Adresse e-mail</label>
                                <input id="email" type="email" name="email" className="w-full input input-primary" placeholder="Votre adresse e-mail" />
                                <ValidationError prefix="Email" field="email" errors={state.errors}/>

                                <label className="label" htmlFor="message">Message</label>
                                <textarea id="message" name="message" className="textarea textarea-primary w-full input" placeholder="Votre message"></textarea>
                                <ValidationError prefix="Message" field="message" errors={state.errors}/>


                                <button type="submit" disabled={state.submitting} className="btn btn-outline btn-primary mt-4">Envoyer un message</button>
                            </fieldset> 
                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactSection;