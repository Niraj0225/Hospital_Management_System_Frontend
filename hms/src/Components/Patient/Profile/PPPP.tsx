import {
  IconMail,
  IconCalendar,
  IconPhone,
  IconMapPin,
  IconId,
  IconDroplet,
  IconCamera,
  IconEdit,
  IconShieldCheck,
} from "@tabler/icons-react";

const ProfilePPPP = () => {

  // Static dummy data for UI design
  const user = {
    name: "Niraj Sharma",
    email: "niraj.sharma@gmail.com",
    profileImage:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Niraj",
    dob: "12 September 1998",
    phone: "+91 98765 43210",
    address: "College Road, Nashik, Maharashtra",
    aadhaar: "XXXX XXXX 8910",
    bloodGroup: "AB-",
  };

  const personalInfo = [
    {
      label: "Date of Birth",
      value: user.dob,
      icon: IconCalendar,
    },
    {
      label: "Phone Number",
      value: user.phone,
      icon: IconPhone,
    },
    {
      label: "Address",
      value: user.address,
      icon: IconMapPin,
    },
    {
      label: "Aadhaar Number",
      value: user.aadhaar,
      icon: IconId,
    },
    {
      label: "Blood Group",
      value: user.bloodGroup,
      icon: IconDroplet,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-10">

      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Profile Header */}
        <div className="p-6 sm:p-8 lg:p-10">

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            {/* User Details */}
            <div className="flex flex-col items-center gap-5 sm:flex-row">

              <div className="relative">

                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="h-28 w-28 rounded-full border-4 border-teal-100 bg-teal-50 object-cover"
                />

                <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-teal-500" />

              </div>

              <div className="text-center sm:text-left">

                <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                  {user.name}
                </h1>

                <p className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-500 sm:justify-start">
                  <IconMail size={17} />
                  {user.email}
                </p>

                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  <IconShieldCheck size={15} />
                  Verified Profile
                </div>

              </div>

            </div>

            {/* Header Actions - Design Only */}
            <div className="flex justify-center gap-3">

              <button className="flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600">
                <IconCamera size={18} />
                Upload
              </button>

              <button className="flex items-center gap-2 rounded-lg border border-teal-500 px-5 py-3 text-sm font-semibold text-teal-600 transition hover:bg-teal-50">
                <IconEdit size={18} />
                Edit
              </button>

            </div>

          </div>

        </div>

        {/* Divider */}
        <div className="mx-6 border-t border-slate-200 sm:mx-10" />

        {/* Personal Information */}
        <div className="p-6 sm:p-8 lg:p-10">

          <div className="mb-7 flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your personal details and information
              </p>
            </div>

            <span className="hidden rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600 sm:block">
              05 Details
            </span>

          </div>

          {/* Information Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {personalInfo.map((item, index) => {

              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:border-teal-200 hover:bg-teal-50/50 hover:shadow-sm"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-600 transition group-hover:bg-teal-500 group-hover:text-white">
                    <Icon size={23} stroke={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>

                    <h3 className="wrap-break-word text-sm font-semibold text-slate-700 sm:text-base">
                      {item.value}
                    </h3>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Footer */}
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">

            <p>Personal Profile Management</p>

            <p>© 2026 All Rights Reserved</p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProfilePPPP;
