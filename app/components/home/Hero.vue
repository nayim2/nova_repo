<template>
  <section class="w-full min-h-screen lg:min-h-[760px] relative pt-4 px-4 overflow-visible">

    <div class="top_gem"></div>

    <!-- 🌟 MOBILE VIEW -->
    <div class="w-full lg:hidden block">
      <div class="max-w-[1440px] mx-auto flex flex-col items-center justify-center pt-15">

        <div class="w-full flex flex-col items-center justify-center gap-y-4 text-center px-3">

          <span class="hero-mini inline-block">Building Brands That Last</span>

          <h3 class="hero-title">
            From startup to enterprise—get, register,
            <span class="text-primary"> effortlessly.</span>
          </h3>

          <p class="hero-sub text-center">
            We offer professional business addresses that empower entrepreneurs
            to register, grow, and scale—built for trust, flexibility, and lasting impact.
          </p>

          <!-- Divider -->
          <span class="w-24 h-1 my-4 bg-primary rounded-full"></span>

          <!-- Avatar Group -->
          <div class="flex flex-col items-center gap-3">
            <div class="flex -space-x-3">
              <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" class="avatar-sm" />
              <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" class="avatar-sm" />
              <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" class="avatar-sm" />
              <img src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp" class="avatar-sm" />
            </div>

            <p class="text-lg font-medium leading-tight">
              Trusted by <span class="text-primary font-semibold">5000+</span><br />
              worldwide users
            </p>
          </div>

        </div>
      </div>
    </div>


    <!-- 🌟 DESKTOP VIEW -->
    <div class="hidden lg:block">
      <div class="max-w-[1440px] mx-auto flex items-center justify-between gap-10 px-4">

        <!-- LEFT CONTENT -->
        <div class="w-1/2 flex flex-col gap-y-4 pt-16">

          <span class="hero-mini">Building Brands That Last</span>

          <h3 class="hero-title text-left">
            From startup to enterprise—get, register,
            <span class="text-primary"> effortlessly.</span>
          </h3>

          <p class="hero-sub text-left max-w-[80%]">
            We offer professional business addresses that empower entrepreneurs
            to register, grow, and scale—built for trust, flexibility, and lasting impact.
          </p>

          <span class="w-28 h-1 my-4 bg-primary rounded-full"></span>

          <!-- Avatar Group Desktop -->
          <div class="flex items-center gap-4">
            <div class="flex -space-x-4">
              <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" class="avatar-lg" />
              <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" class="avatar-lg" />
              <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" class="avatar-lg" />
              <img src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp" class="avatar-lg" />
            </div>

            <p class="text-lg font-medium">
              Trusted by <span class="text-primary font-semibold">5000+</span><br />
              worldwide users
            </p>
          </div>
        </div>


        <!-- RIGHT FORM -->
        <div class="w-1/2 flex justify-end pt-20">
          <div class="w-[450px] bg-white/10 border border-primary/20 backdrop-blur-3xl px-6 py-8 rounded-md shadow-md">

            <div class="flex flex-col gap-4">

              <fieldset class="fieldset w-full">
                <legend class="fieldset-legend text-primary">Name</legend>
                <input type="text" class="input input-primary w-full" placeholder="Name" />
              </fieldset>

              <fieldset class="fieldset w-full">
                <legend class="fieldset-legend text-primary">Phone</legend>
                <input type="text" class="input input-primary w-full" placeholder="Phone" />
              </fieldset>

              <fieldset class="fieldset w-full">
                <legend class="fieldset-legend text-primary">Email</legend>
                <input type="text" class="input input-primary w-full" placeholder="Email" />
              </fieldset>

              <fieldset class="fieldset w-full">
                <legend class="fieldset-legend text-primary">Location</legend>
                <input type="text" class="input input-primary w-full" placeholder="Location" />
              </fieldset>

              <fieldset class="fieldset w-full">
                <legend class="fieldset-legend text-primary">Message</legend>
                <textarea rows="3" class="textarea textarea-primary w-full" placeholder="Message"></textarea>
              </fieldset>

              <button class="btn btn-primary w-full mt-3">Submit</button>

            </div>

          </div>
        </div>

      </div>
    </div>

  </section>
</template>

<style scoped>
.avatar-sm {
  width: 42px;
  height: 42px;
  border-radius: 9999px;
  border: 2px solid white;
}

.avatar-lg {
  width: 90px;
  height: 90px;
  border-radius: 9999px;
  border: 3px solid white;
}
</style>
