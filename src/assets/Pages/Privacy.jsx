import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-4xl font-bold mb-6 text-blue-700 text-center">
          Privacy Policy
        </h1>

        <p className="mb-6">
          We respect the privacy of those who visit our website. In accordance with this,
          we have created this policy in order to demonstrate our privacy commitment to our users.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">What this Privacy Policy Covers</h2>
          <p>
            This Privacy Policy covers our treatment of personally identifiable information
            that we collect when you are on our site, and when you use our services.
            This policy also covers our treatment of any personally identifiable information
            that third parties share with us.
          </p>
          <p className="mt-3">
            This policy does not apply to the practices of organizations that we do not own or control,
            or to people that we do not employ or manage.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">Information Collection and Use</h2>
          <p>
            We collect personally identifiable information when you register on our website,
            use our services, and visit our pages. We may also receive personally identifiable
            information from third parties.
          </p>
          <p className="mt-3">
            When you register, we ask for your name, email address, zip code, occupation, industry, and personal interests.
            Once you register and sign in to our services, you are no longer anonymous to us.
          </p>
          <p className="mt-3">
            We use this information to customize content, fulfill your service requests,
            and contact you about services.
          </p>
          <p className="mt-3">
            We also automatically receive and record information on our server logs from your browser,
            including your IP address, cookie information, and the page you requested.
            This information is not linked to your account and will not be used to identify you.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">Information Sharing and Disclosure</h2>
          <p>
            We will not sell or rent your personally identifiable information to anyone.
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>We have your consent to share the information;</li>
            <li>We respond to subpoenas, court orders, or legal processes;</li>
            <li>We find that your actions on our websites violate the Terms of Service.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">Changes to this Privacy Policy</h2>
          <p>
            Our Privacy Policy may change from time to time. We will post any changes on this page
            so that you are always aware of what information we gather, how we use it,
            and under what circumstances we disclose it.
          </p>
          <p className="mt-3">
            Any significant changes will be announced on our home page.
            If you disagree with the changes, you can discontinue visiting our site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">Questions or Suggestions</h2>
          <p>
            If you have any questions or suggestions, feel free to send us an email.
          </p>
        </section>

        <footer className="mt-10 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} YourWebsiteName. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
