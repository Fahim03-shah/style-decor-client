import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiMail, FiMapPin, FiPhone, FiClock } from "react-icons/fi";
import { BUSINESS_HOURS } from "../utils/constants";

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Thanks! We'll get back to you within 24 hours.");
    reset();
  };

  const info = [
    { icon: FiMapPin, label: "Studio", value: "House 12, Road 5, GEC Circle, Chattogram 4000" },
    { icon: FiPhone, label: "Phone", value: "+880 1700-000000" },
    { icon: FiMail, label: "Email", value: "hello@styledecor.com" },
  ];

  return (
    <div className="container-x py-12">
      <div className="mb-10 max-w-2xl">
        <p className="eyebrow mb-2">Contact</p>
        <h1 className="text-4xl font-semibold md:text-5xl">Let's plan something beautiful</h1>
        <p className="mt-3 text-base-content/70">Questions about a package, a custom event or a partnership? Send us a message.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card-soft flex gap-4 p-5">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon /></div>
              <div>
                <p className="text-sm text-base-content/60">{label}</p>
                <p className="font-medium">{value}</p>
              </div>
            </div>
          ))}
          <div className="card-soft flex gap-4 p-5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><FiClock /></div>
            <div>
              <p className="text-sm text-base-content/60">Working hours</p>
              {BUSINESS_HOURS.map((h) => (
                <p key={h.day} className="font-medium">{h.day}: <span className="font-normal">{h.time}</span></p>
              ))}
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="card-soft space-y-4 p-6 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Name</legend>
              <input className="input w-full" {...register("name", { required: true })} />
              {errors.name && <p className="text-xs text-error">Name is required</p>}
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Email</legend>
              <input type="email" className="input w-full" {...register("email", { required: true })} />
              {errors.email && <p className="text-xs text-error">Email is required</p>}
            </fieldset>
          </div>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Subject</legend>
            <input className="input w-full" {...register("subject")} />
          </fieldset>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Message</legend>
            <textarea rows={5} className="textarea w-full" {...register("message", { required: true })} />
            {errors.message && <p className="text-xs text-error">Message is required</p>}
          </fieldset>
          <button className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting && <span className="loading loading-spinner loading-sm" />} Send message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
