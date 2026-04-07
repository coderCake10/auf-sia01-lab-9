"use client";

import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";

export default function ResumePage() {
  const { isLoaded, userId } = useAuth();

  // Wait for Clerk to load to avoid flickering
  if (!isLoaded) return <p>Loading authentication...</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
        <h1>GENE</h1>
        {/* Requirement: Logout feature  */}
        {userId && <UserButton />}
      </header>

      {/* Requirement: Unauthenticated Page  */}
      {!userId ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <p>This Curriculum Vitae is protected. Please sign in to view my professional details.</p>
          <SignInButton mode="modal">
            <button style={{ padding: '10px 20px', backgroundColor: '#000', color: '#fff', border: 'none', cursor: 'pointer' }}>
              Sign In to View CV
            </button>
          </SignInButton>
        </div>
      ) : (
        /* Requirement: Authenticated Page  */
        <main>
          <p>Angeles, Philippines | College Student</p>
          
          <section>
            <h2 style={{ borderBottom: '1px solid #ccc' }}>EDUCATION</h2>
            <p><strong>Angeles University Foundation</strong></p>
            <p>Bachelor of Science in Information Technology (Present)</p>
          </section>

          <section>
            <h2 style={{ borderBottom: '1px solid #ccc' }}>PROJECTS</h2>
            <p><strong>FlowSense - Team Lead</strong></p>
            <ul>
              <li>Leading development of a 3D interactive kiosk mapping system.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ borderBottom: '1px solid #ccc' }}>TECHNICAL SKILLS</h2>
            <p><strong>Languages:</strong> Python, PHP, JavaScript, SQL</p>
          </section>
        </main>
      )}
    </div>
  );
}