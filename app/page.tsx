/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { FileText, Download, Book, Database, Shield, Rocket, Users, Zap } from 'lucide-react';

const AcademiaHubBlueprint = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">AcademiaHub</h1>
              <p className="text-xl mt-2 opacity-75">A Social Platform for Scholarly Research : A project by Het and Zara </p>
            </div>
          </div>
        </div>

        {/* Table of Contents */}
        <div id="pdf-content" className="p-8">
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Book size={24} className="text-indigo-600" />
              Table of Contents
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-md">
              <div className="space-y-2">
                <div className="font-semibold text-indigo-600">Executive Summary</div>
                <div className="pl-4">Project Overview</div>
                <div className="pl-4">Key Innovations</div>
                <div className="pl-4">Technology Stack</div>
                
                <div className="font-semibold text-indigo-600 mt-4">Part I: System Architecture</div>
                <div className="pl-4">1.1 MERN Stack Overview</div>
                <div className="pl-4">1.2 Component Breakdown</div>
                <div className="pl-4">1.3 Asynchronous Worker Service</div>
                
                <div className="font-semibold text-indigo-600 mt-4">Part II: Data Model & API Strategy</div>
                <div className="pl-4">2.1 Database Schema Design</div>
                <div className="pl-4">2.2 Schema Enhancements & Indexing</div>
                <div className="pl-4">2.3 Multi-API Integration</div>
                <div className="pl-4">2.4 API Robustness & Fallbacks</div>
              </div>
              
              <div className="space-y-2">
                <div className="font-semibold text-indigo-600">Part III: Core Features</div>
                <div className="pl-4">3.1 User Authentication & Roles</div>
                <div className="pl-4">3.2 Paper Search & Details</div>
                <div className="pl-4">3.3 Content Curation Algorithms</div>
                <div className="pl-4">3.4 Community Interaction</div>
                
                <div className="font-semibold text-indigo-600 mt-4">Part IV: Innovative Features</div>
                <div className="pl-4">4.1 AI-Enhanced Summaries</div>
                <div className="pl-4">4.2 Citation Graph Visualization</div>
                <div className="pl-4">4.3 Mentorship Matching</div>
                <div className="pl-4">4.4 Collaborative Annotations</div>
                <div className="pl-4">4.5 Gamification & Engagement</div>
                
                <div className="font-semibold text-indigo-600 mt-4">Part V: Security & Deployment</div>
                <div className="pl-4">5.1 Security Checklist</div>
                <div className="pl-4">5.2 Testing Strategy</div>
                <div className="pl-4">5.3 Zero-Cost Deployment</div>
                
                <div className="font-semibold text-indigo-600 mt-4">Part VI: Roadmap & Timeline</div>
                <div className="font-semibold text-indigo-600 mt-4">Appendices</div>
              </div>
            </div>
          </section>

          {/* Executive Summary */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Executive Summary</h2>
            
            <div className="bg-indigo-50 p-6 rounded-lg mb-6">
              <h3 className="font-semibold text-lg mb-3">Project Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                AcademiaHub is a next-generation social platform designed to transform how researchers discover, 
                discuss, and collaborate on scholarly work. By combining real-time academic data from arXiv with 
                AI-powered insights, citation network visualization, and community-driven features, AcademiaHub 
                creates a compelling ecosystem that goes far beyond traditional paper repositories.
              </p>
            </div>

            <h3 className="font-semibold text-lg mb-3">Key Innovations</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="border-l-4 border-indigo-600 pl-4">
                <div className="font-semibold text-indigo-600">Interactive Citation Graphs</div>
                <p className="text-md text-gray-600">Navigate the web of scientific knowledge with clickable, 
                explorable network visualizations powered by Semantic Scholar data</p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <div className="font-semibold text-blue-600">AI-Powered Comprehension</div>
                <p className="text-md text-gray-600">Free, on-demand abstractive summaries using Hugging Face 
                models make complex research accessible to all</p>
              </div>
              <div className="border-l-4 border-purple-600 pl-4">
                <div className="font-semibold text-purple-600">Personalized Discovery</div>
                <p className="text-md text-gray-600">Role-specific content curation algorithms surface the most 
                relevant papers based on your research interests</p>
              </div>
              <div className="border-l-4 border-pink-600 pl-4">
                <div className="font-semibold text-pink-600">Mentorship Ecosystem</div>
                <p className="text-md text-gray-600">Intelligent matching system connects early-career researchers 
                with experienced mentors in their field</p>
              </div>
            </div>

            <h3 className="font-semibold text-lg mb-3">Technology Stack</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="font-semibold text-green-700">MongoDB</div>
                <div className="text-sm text-gray-600">NoSQL Database</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="font-semibold text-yellow-700">Express.js</div>
                <div className="text-sm text-gray-600">REST API</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="font-semibold text-blue-700">React</div>
                <div className="text-sm text-gray-600">Frontend SPA</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="font-semibold text-green-700">Node.js</div>
                <div className="text-sm text-gray-600">Runtime</div>
              </div>
            </div>
          </section>

          {/* Part I: System Architecture */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Database size={24} className="text-indigo-600" />
              Part I: System Architecture
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">1.1 MERN Stack Overview</h3>
                <p className="text-gray-700 mb-4">
                  The application leverages a modern, full-stack JavaScript architecture centered on the MERN stack. 
                  This unified technology choice enables seamless data flow, reduces context switching, and allows 
                  for rapid development with a consistent codebase from database to user interface.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">1.2 Component Breakdown</h3>
                
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Frontend (React)</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>Single Page Application with React Router for client-side routing</li>
                      <li>Material-UI (MUI) component library for consistency and dark mode support</li>
                      <li>Progressive Web App (PWA) configuration with service worker for offline bookmarks</li>
                      <li>State management with React Context API and hooks</li>
                      <li>Stateful URLs encoding application state (e.g., /search?q=ai&page=2)</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Backend (Node.js + Express.js)</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>RESTful API architecture with JSON payloads</li>
                      <li>JWT-based stateless authentication</li>
                      <li>Role-Based Access Control (RBAC) middleware</li>
                      <li>Helmet.js for automatic secure HTTP headers</li>
                      <li>Centralized error handling middleware</li>
                      <li>Rate limiting per endpoint and IP address</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">Database (MongoDB)</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>MongoDB Atlas Free Tier M0 (512MB storage)</li>
                      <li>Mongoose ODM for schema validation and relationships</li>
                      <li>Strategic indexes on high-query fields (arxivId, publishedDate, categories)</li>
                      <li>Embedded documents for performance (top 5 recent comments in papers)</li>
                      <li>TTL indexes for automatic cleanup of expired sessions</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">Asynchronous Worker Service</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>Separate Node.js process for time-consuming tasks</li>
                      <li>Scheduled via Render.com Cron Jobs or GitHub Actions (free)</li>
                      <li>Polls arXiv API hourly for new papers respecting rate limits</li>
                      <li>Batches Semantic Scholar requests for citation data enrichment</li>
                      <li>Redis queue (Upstash free tier) for AI summarization job management</li>
                      <li>Computes user badges and engagement metrics via aggregation pipelines</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">1.3 System Architecture Diagram</h3>
                <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                  <div className="text-center text-gray-500 text-md mb-2">System Flow</div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-center gap-4">
                      <div className="bg-blue-100 p-3 rounded text-center text-md">User Browser<br/>(React PWA)</div>
                      <div className="text-2xl">↔</div>
                      <div className="bg-green-100 p-3 rounded text-center text-md">Express API<br/>(Node.js)</div>
                    </div>
                    <div className="flex items-center justify-center gap-4">
                      <div className="text-2xl">↕</div>
                    </div>
                    <div className="flex items-center justify-center gap-4">
                      <div className="bg-purple-100 p-3 rounded text-center text-md">MongoDB<br/>(Atlas Free)</div>
                      <div className="bg-yellow-100 p-3 rounded text-center text-md">Worker<br/>(Scheduled)</div>
                    </div>
                    <div className="flex items-center justify-center gap-4">
                      <div className="text-2xl">↕</div>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <div className="bg-orange-100 p-2 rounded text-sm">arXiv API</div>
                      <div className="bg-orange-100 p-2 rounded text-sm">Semantic Scholar</div>
                      <div className="bg-orange-100 p-2 rounded text-sm">Hugging Face</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Part II: Data Model */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Database size={24} className="text-indigo-600" />
              Part II: Data Model & API Strategy
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">2.1 Database Collections Schema</h3>
                <p className="text-gray-700 mb-4">
                  The schema design fulfills all mandatory requirements: 2 distinct user models (Reader/Academic), 
                  2 domain object models (Papers/Authors), one-to-many relationships (Paper → Comments), 
                  and many-to-many relationships (Users ↔ Papers via Bookmarks).
                </p>

                <div className="space-y-3">
                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">users Collection</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId (Primary Key)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">username</span>: String (Unique, indexed)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">email</span>: String (Unique, indexed)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">passwordHash</span>: String (bcrypt hashed)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">role</span>: Enum ['Reader', 'Academic', 'Admin'] <span className="text-green-600">✓ 2 User Models</span></div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">profile</span>: Object (bio, affiliation, avatar, researchInterests)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">emailVerified</span>: Boolean (NEW)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">badges</span>: Array of Strings (NEW - gamification)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">mentorshipStatus</span>: Object (NEW - seeking/offering, preferences)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">lastActive</span>: Date (NEW)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">papers Collection</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId (Primary Key)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">arxivId</span>: String (Unique, indexed) <span className="text-green-600">✓ Domain Model 1</span></div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">title</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">abstract</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">authors</span>: Array of Objects (name, affiliation) <span className="text-green-600">✓ Domain Model 2</span></div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">categories</span>: Array of Strings (indexed)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">pdfLink</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">publishedDate</span>: Date (indexed for sorting)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">citationCount</span>: Number (from Semantic Scholar)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">referenceCount</span>: Number (from Semantic Scholar)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">aiSummary</span>: String (cached, from Hugging Face)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">recentComments</span>: Array (embedded top 5 comments for performance - NEW)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">commentCount</span>: Number (NEW - for sorting)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">bookmarkCount</span>: Number (NEW - for popularity score)</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">comments Collection</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">paperId</span>: ObjectId (ref: papers) <span className="text-green-600">✓ 1-to-Many</span></div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">userId</span>: ObjectId (ref: users, nullable for anonymous)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">content</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">displayName</span>: String (for anonymous users)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">anonymousIpHash</span>: String (NEW - spam prevention)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">upvotes</span>: Number (NEW)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">deletedAt</span>: Date (NEW - soft delete for moderation)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date (indexed with paperId)</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">bookmarks Collection</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">userId</span>: ObjectId (ref: users) <span className="text-green-600">✓ Many-to-Many</span></div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">paperId</span>: ObjectId (ref: papers)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date</div>
                      <div className="text-sm text-gray-600 mt-2">Compound index on (userId, paperId) for uniqueness</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">follows Collection</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">userId</span>: ObjectId (ref: users, indexed)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">followedType</span>: Enum ['author', 'category', 'institution']</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">followedValue</span>: String (indexed)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">messages Collection (NEW)</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">fromUserId</span>: ObjectId (ref: users)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">toUserId</span>: ObjectId (ref: users)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">content</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">read</span>: Boolean</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">annotations Collection (NEW)</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">paperId</span>: ObjectId (ref: papers)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">userId</span>: ObjectId (ref: users)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">selectedText</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">annotation</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">position</span>: Object (start, end offsets)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">replies</span>: Array of Objects (threaded discussions)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date</div>
                    </div>
                  </details>

                  <details className="bg-gray-50 p-4 rounded-lg">
                    <summary className="font-semibold cursor-pointer text-indigo-600">readingLists Collection (NEW)</summary>
                    <div className="mt-3 text-md space-y-1">
                      <div><span className="font-mono bg-white px-2 py-1 rounded">_id</span>: ObjectId</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">userId</span>: ObjectId (ref: users)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">title</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">description</span>: String</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">paperIds</span>: Array of ObjectIds (ordered list)</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">isPublic</span>: Boolean</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">tags</span>: Array of Strings</div>
                      <div><span className="font-mono bg-white px-2 py-1 rounded">createdAt</span>: Date</div>
                    </div>
                  </details>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">2.2 Index Strategy for Performance</h3>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="font-semibold mb-2">Critical Indexes:</div>
                  <ul className="list-disc list-inside space-y-1 text-md">
                    <li><span className="font-mono">papers.arxivId</span> - Unique, for fast lookup by arXiv ID</li>
                    <li><span className="font-mono">papers.publishedDate</span> - Descending, for "Latest Papers" feed</li>
                    <li><span className="font-mono">papers.categories</span> - Multi-key, for category filtering</li>
                    <li><span className="font-mono">follows.userId + follows.followedValue</span> - Compound, for "For You" feed generation</li>
                    <li><span className="font-mono">comments.paperId + comments.createdAt</span> - Compound, for loading discussions</li>
                    <li><span className="font-mono">bookmarks.userId + bookmarks.paperId</span> - Compound unique, prevents duplicate bookmarks</li>
                    <li><span className="font-mono">users.email</span> - Unique, for login</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">2.3 Multi-API Integration Architecture</h3>
                <p className="text-gray-700 mb-4">
                  All external API calls are centralized in a dedicated service layer within the Node.js backend, 
                  providing a single point of control for security, rate limiting, caching, and error handling.
                </p>

                <div className="space-y-3">
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">arXiv API (Primary Data Source)</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>Access: Free, no authentication required</li>
                      <li>Rate Limit: Recommended 3-second delay between requests (enforced by worker)</li>
                      <li>Usage: Search endpoint for live queries, id_list for fetching specific papers</li>
                      <li>Response Format: Atom XML (parsed to JSON by backend)</li>
                      <li>Query Syntax: Supports field prefixes (au:, ti:, cat:) and boolean operators</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Semantic Scholar API (Enrichment Layer)</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>Access: Free tier, no API key required</li>
                      <li>Rate Limit: 1 request/second for free tier (batched by worker)</li>
                      <li>Usage: Lookup by arXiv ID, fetch citation/reference counts</li>
                      <li>Endpoints: /paper/arXiv:{'{'}id{'}'}, /paper/{'{'}id{'}'}/citations, /author/search</li>
                      <li>Fallback: If API down, serve cached data with user notification</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">Hugging Face Inference API (AI Summaries)</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>Access: Free tier for inference (rate-limited)</li>
                      <li>Models: facebook/bart-large-cnn or t5-base for summarization</li>
                      <li>Alternative: Transformers.js for client-side inference (zero server cost)</li>
                      <li>Implementation: Async job queue (Redis via Upstash)</li>
                      <li>Caching: All summaries saved to papers.aiSummary field</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">2.4 API Robustness Strategy (NEW)</h3>
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="font-semibold text-red-900 mb-2">Fallback Mechanisms:</div>
                  <ul className="list-disc list-inside space-y-2 text-md text-gray-700">
                    <li><strong>API Timeout:</strong> 10-second timeout on all external requests</li>
                    <li><strong>Retry Logic:</strong> Exponential backoff (3 retries with 2x delay) for transient failures</li>
                    <li><strong>Circuit Breaker:</strong> After 5 consecutive failures, switch to cache-only mode for 5 minutes</li>
                    <li><strong>Stale Data Serving:</strong> If live API fails, serve cached data with banner: "Showing cached results"</li>
                    <li><strong>Graceful Degradation:</strong> Core features (search, comments) work even if enrichment APIs fail</li>
                    <li><strong>Health Check Endpoint:</strong> /api/health returns status of all external dependencies</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Part III: Core Features */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Users size={24} className="text-indigo-600" />
              Part III: Core Features (Mandatory Requirements)
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">3.1 User Authentication & Role-Based Access</h3>
                
                <div className="bg-indigo-50 p-4 rounded-lg mb-4">
                  <div className="font-semibold mb-2">Authentication Flow:</div>
                  <ol className="list-decimal list-inside space-y-1 text-md">
                    <li>User registers with email/password</li>
                    <li>Password hashed with bcrypt (10 salt rounds)</li>
                    <li>Email verification sent via SendGrid/Mailgun free tier</li>
                    <li>User selects role: Reader (default) or Academic</li>
                    <li>On login: JWT generated with userId + role + expiry (15 min)</li>
                    <li>Refresh token (7 days) stored in httpOnly cookie</li>
                    <li>JWT included in Authorization header for all authenticated requests</li>
                  </ol>
                </div>

                <div className="space-y-3">
                  <div className="border-l-4 border-blue-600 pl-4">
                    <div className="font-semibold text-blue-900">Reader Role (Default)</div>
                    <p className="text-md text-gray-700">Interface focused on content discovery and consumption</p>
                    <ul className="list-disc list-inside text-md text-gray-600 mt-1">
                      <li>Personalized "For You" feed based on follows</li>
                      <li>Explore page with latest and trending papers</li>
                      <li>Paper detail pages with comments and discussions</li>
                      <li>Bookmark management and reading lists</li>
                      <li>Profile page with activity history</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-purple-600 pl-4">
                    <div className="font-semibold text-purple-900">Academic Role (Distinct Interface)</div>
                    <p className="text-md text-gray-700">All Reader features PLUS professional tools dashboard</p>
                    <ul className="list-disc list-inside text-md text-gray-600 mt-1">
                      <li><strong>My Publications Tab:</strong> Auto-populated by searching for author name</li>
                      <li><strong>Citation Metrics:</strong> Aggregated h-index, total citations from Semantic Scholar</li>
                      <li><strong>Co-Author Network:</strong> Visualization of collaboration graph</li>
                      <li><strong>Mentorship Center:</strong> Opt-in to mentor/mentee matching</li>
                      <li><strong>Research Impact:</strong> Track which papers are most discussed on platform</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg mt-4">
                  <div className="font-semibold text-green-900 mb-2">Anonymous Access (NEW Enhancement):</div>
                  <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                    <li>Browse all content (search, explore, paper details, comments)</li>
                    <li>Bookmark papers to browser localStorage</li>
                    <li>Post anonymous comments (with CAPTCHA + rate limiting + IP hash)</li>
                    <li>On registration/login: sync localStorage bookmarks to account</li>
                    <li>Actions requiring identity (follow, message) trigger login prompt</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">3.2 Paper Search & Details Pipeline</h3>
                
                <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                  <div className="font-semibold mb-2">Search Page (/search) - Live API Query</div>
                  <ol className="list-decimal list-inside space-y-1 text-md">
                    <li>User enters query in header search bar</li>
                    <li>Frontend sends GET /api/search?q=machine+learning&page=1</li>
                    <li>Backend constructs arXiv API query with proper syntax</li>
                    <li>Results fetched in real-time, parsed from Atom XML to JSON</li>
                    <li>Frontend displays paginated results (20 per page)</li>
                    <li>Each result card shows: title, authors, abstract preview, published date</li>
                    <li>Click navigates to /details/{'{'}arxivId{'}'}</li>
                  </ol>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="font-semibold mb-2">Details Page (/details/{'{'}arxivId{'}'}) - Hybrid Data Model</div>
                  <ol className="list-decimal list-inside space-y-1 text-md">
                    <li><strong>Fetch Live Data:</strong> arXiv API call with id_list parameter for latest metadata</li>
                    <li><strong>Query Local Cache:</strong> MongoDB papers collection for enriched data (citations, summary)</li>
                    <li><strong>Fetch Social Data:</strong> Query comments and bookmarks collections</li>
                    <li><strong>Check User State:</strong> Has current user bookmarked? Are they following author?</li>
                    <li><strong>Consolidate:</strong> Merge all data into single JSON response</li>
                    <li><strong>Display:</strong> Abstract, authors (clickable), PDF link, citation count, AI summary button, embedded top 5 comments, full comment thread, citation graph section</li>
                  </ol>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">3.3 Content Curation Algorithms</h3>
                
                <div className="space-y-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">"For You" Feed (Logged-in Users)</h4>
                    <div className="text-md space-y-2">
                      <div><strong>Algorithm (Improved):</strong></div>
                      <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
{`// Pseudocode
userFollows = follows.find(userId: currentUser)
relevantPapers = papers.find
  authors.name in userFollows.authors OR
  categories in userFollows.categories OR
  authors.affiliation in userFollows.institutions
  publishedDate >= last30Days

// Role-specific ranking
if user.role === Academic
  score = citationCount * 0.4 + newness * 0.6
else
  score = (commentCount * 2 + bookmarkCount) * 0.4 + newness * 0.6

// Diversity injection: 10% of feed from adjacent fields
diversityPapers = papers.find
  categories in adjacentCategories
  citationCount >= threshold
  limit feedSize * 0.1

return relevantPapers.sort(score).concat(diversityPapers)`}
                      </pre>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">"Explore" Page (Anonymous Users)</h4>
                    <div className="text-md space-y-2">
                      <ul className="list-disc list-inside">
                        <li><strong>Latest Papers:</strong> papers.find().sort({'{'}publishedDate: -1{'}'}).limit(20)</li>
                        <li><strong>Popular This Week:</strong> MongoDB aggregation calculating popularity score:</li>
                      </ul>
                      <pre className="bg-white p-3 rounded text-sm overflow-x-auto mt-2">
{`// Popularity Score
papers.aggregate
  match: publishedDate >= last7Days
  addFields:
    popularityScore = bookmarkCount * 2 + commentCount + citationCount / 10
  sort: popularityScore descending
  limit: 20`}
                      </pre>
                      <li className="mt-2"><strong>Trending Topics:</strong> User-voted challenges with curated feeds</li>
                      <li><strong>Multi-Source Filter:</strong> Toggle between arXiv, PubMed, CORE</li>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">3.4 Community Interaction System</h3>
                
                <div className="space-y-4">
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">Commenting System</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li><strong>Registered Users:</strong> Comment with profile picture + username + role badge</li>
                      <li><strong>Anonymous Users:</strong> Enter display name + pass CAPTCHA + rate limited to 5/hour by IP</li>
                      <li><strong>Real-time Updates:</strong> Socket.io pushes new comments to all viewers of paper</li>
                      <li><strong>Upvoting (NEW):</strong> Users can upvote comments, sorted by votes + recency</li>
                      <li><strong>Moderation (NEW):</strong> Soft delete with deletedAt timestamp, content hidden but retrievable</li>
                      <li><strong>Threading:</strong> Nested replies supported up to 3 levels deep</li>
                    </ul>
                  </div>

                  <div className="bg-pink-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-pink-900 mb-2">Bookmarking & Collections</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li><strong>Anonymous:</strong> localStorage with sync on login</li>
                      <li><strong>Registered:</strong> Stored in bookmarks collection (many-to-many with papers)</li>
                      <li><strong>Reading Lists (NEW):</strong> Organize bookmarks into themed lists with descriptions</li>
                      <li><strong>Public/Private:</strong> Share reading lists with other users or keep private</li>
                      <li><strong>BibTeX Export (NEW):</strong> Generate citations for all bookmarked papers</li>
                      <li><strong>Offline Access (PWA):</strong> Bookmarked papers cached for offline reading</li>
                    </ul>
                  </div>

                  <div className="bg-teal-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-teal-900 mb-2">Follow System</h4>
                    <ul className="list-disc list-inside space-y-1 text-md text-gray-700">
                      <li>Follow individual authors (by name string)</li>
                      <li>Follow entire subject categories (e.g., cs.AI, physics.gen-ph)</li>
                      <li>Follow institutions (e.g., "Stanford University")</li>
                      <li>Follows drive "For You" feed personalization</li>
                      <li>Manage all follows from profile page</li>
                      <li>Email notifications for new papers (optional, weekly digest)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Part IV: Innovative Features */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Zap size={24} className="text-indigo-600" />
              Part IV: Innovative Features (Value-Add)
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">4.1 AI-Enhanced Comprehension</h3>
                <p className="text-gray-700 mb-4">
                  Make complex research accessible through free, on-demand abstractive summaries
                </p>
                
                <div className="space-y-3">
                  <div>
                    <div className="font-semibold text-md mb-1">Implementation Strategy:</div>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Option 1 (Server):</strong> Hugging Face Inference API with facebook/bart-large-cnn model</li>
                      <li><strong>Option 2 (Client):</strong> Transformers.js running T5-small in browser (zero server cost)</li>
                      <li><strong>Job Queue:</strong> Redis (Upstash free tier) manages summarization requests</li>
                      <li><strong>Caching:</strong> Once generated, stored in papers.aiSummary field permanently</li>
                      <li><strong>UI:</strong> "Generate AI Summary" button → loading state → summary displayed with disclaimer</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-3 rounded">
                    <div className="text-sm font-mono">
                      User clicks "Summarize" → Backend adds job to Redis queue → Worker processes → 
                      Calls Hugging Face API → Stores result → WebSocket notifies frontend → Summary appears
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">4.2 Interactive Citation Graph Visualization</h3>
                <p className="text-gray-700 mb-4">
                  Explore the web of scientific knowledge through dynamic, clickable network graphs
                </p>
                
                <div className="space-y-3">
                  <div>
                    <div className="font-semibold text-md mb-1">Backend Data Preparation:</div>
                    <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
{`GET /api/papers/:arxivId/graph
1. Query Semantic Scholar for citations + references
2. Transform to graph format:
   nodes: [id, title, author, type: citing or cited]
   edges: [source: nodeId, target: nodeId]
3. Limit depth to 2 degrees (configurable)
4. Return JSON with ~50-100 nodes max for performance`}
                    </pre>
                  </div>

                  <div>
                    <div className="font-semibold text-md mb-1">Frontend Visualization (Cytoscape.js):</div>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Layout:</strong> Force-directed (CoSE) with current paper at center</li>
                      <li><strong>Node Colors:</strong> Current paper (blue), citing papers (green), cited papers (orange)</li>
                      <li><strong>Node Size:</strong> Scaled by citation count</li>
                      <li><strong>Interactions:</strong>
                        <ul className="list-circle list-inside pl-4 mt-1">
                          <li>Click node → navigate to that paper's detail page</li>
                          <li>Hover → tooltip with title + author + citation count</li>
                          <li>Pan + zoom + drag nodes</li>
                          <li>Keyboard nav: Tab cycles nodes, Enter navigates</li>
                        </ul>
                      </li>
                      <li><strong>Export (NEW):</strong> Download as PNG or SVG for presentations</li>
                      <li><strong>Accessibility:</strong> Alternative list view for screen readers</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">4.3 Mentorship Matching System</h3>
                <p className="text-gray-700 mb-4">
                  Connect early-career researchers with experienced mentors in their field
                </p>
                
                <div className="space-y-3">
                  <div className="bg-white p-4 rounded">
                    <div className="font-semibold text-md mb-2">Matching Algorithm:</div>
                    <pre className="text-sm overflow-x-auto">
{`For Academic role users who opt-in:
1. Extract research interests from profile + followed categories
2. Query Semantic Scholar for their publication record
3. Calculate seniority score based on:
   - Years since first publication
   - Total citations
   - H-index
4. Match:
   - High seniority (>100 citations) → potential mentors
   - Low seniority (<20 citations) → seeking mentorship
5. Suggest matches with overlapping research interests
6. Both parties must accept before enabling messaging`}
                    </pre>
                  </div>

                  <div>
                    <div className="font-semibold text-md mb-1">Features:</div>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>Profile badges: "Seeking Mentor" / "Offering Mentorship"</li>
                      <li>Availability status and preferred contact methods</li>
                      <li>Private messaging system (messages collection)</li>
                      <li>Scheduling integration for virtual meetings (future: calendar API)</li>
                      <li>Feedback system for successful connections</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">4.4 Collaborative Annotations (NEW)</h3>
                <p className="text-gray-700 mb-4">
                  Enable inline discussions on specific parts of abstracts
                </p>
                
                <ul className="list-disc list-inside text-md space-y-1">
                  <li>Highlight text in abstract → "Add annotation" button appears</li>
                  <li>Annotation stored with character position offsets</li>
                  <li>Highlighted text clickable to view threaded discussion</li>
                  <li>Color-coded by annotation count (heatmap of discussion intensity)</li>
                  <li>Library: Annotator.js or Hypothesis (open source)</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">4.5 Gamification & Engagement (NEW)</h3>
                
                <div className="space-y-3">
                  <div>
                    <div className="font-semibold text-md mb-2">Badge System:</div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-white p-2 rounded">🏆 "Citation Hunter" - Viewed 50 citation graphs</div>
                      <div className="bg-white p-2 rounded">💬 "Discussion Leader" - 100+ comments posted</div>
                      <div className="bg-white p-2 rounded">📚 "Weekly Reader" - Logged in 7 days straight</div>
                      <div className="bg-white p-2 rounded">🔖 "Curator" - Created 5 public reading lists</div>
                      <div className="bg-white p-2 rounded">🌟 "Impact Scholar" - Paper reached 50+ bookmarks</div>
                      <div className="bg-white p-2 rounded">🤝 "Mentor" - Successfully matched with mentee</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold text-md mb-1">Paper Challenges:</div>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>Community votes on weekly trending topic (e.g., "AI in Healthcare")</li>
                      <li>Special feed curated for challenge papers</li>
                      <li>Users who read + comment on 5 challenge papers earn badge</li>
                      <li>Gamification drives engagement without monetary incentives</li>
                    </ul>
                  </div>

                  <div>
                    <div className="font-semibold text-md mb-1">Additional Features:</div>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Paper Clubs (NEW):</strong> Schedule live discussion sessions with temporary chat rooms (Socket.io)</li>
                      <li><strong>Browser Extension (NEW):</strong> Detect arXiv links on any page, show "Open in AcademiaHub" with comment count</li>
                      <li><strong>Email Digests (NEW):</strong> Weekly summary of new papers from followed authors (SendGrid free tier)</li>
                      <li><strong>Multi-Source Expansion (NEW):</strong> Integrate PubMed and CORE APIs for broader coverage</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Part V: Security & Deployment */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Shield size={24} className="text-indigo-600" />
              Part V: Security, Testing & Deployment
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">5.1 Comprehensive Security Checklist</h3>
                
                <div className="space-y-3">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-900 mb-2">Authentication & Authorization</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>✅ Passwords hashed with bcrypt (10 salt rounds)</li>
                      <li>✅ JWT tokens with 15-minute expiry</li>
                      <li>✅ Refresh tokens in httpOnly cookies (7-day expiry)</li>
                      <li>✅ RBAC middleware on all protected routes</li>
                      <li>✅ Email verification via SendGrid/Mailgun</li>
                      <li>✅ Password reset with time-limited tokens</li>
                    </ul>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">Input Validation & Sanitization</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>✅ Joi schemas for all API request bodies</li>
                      <li>✅ Express-validator for query parameters</li>
                      <li>✅ MongoDB sanitize to prevent NoSQL injection</li>
                      <li>✅ XSS protection via DOMPurify on user content</li>
                      <li>✅ File upload validation (if implemented)</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">Network Security</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>✅ Helmet.js for secure HTTP headers (CSP, HSTS, X-Frame-Options)</li>
                      <li>✅ CORS configured for frontend domain only</li>
                      <li>✅ HTTPS enforced in production (Vercel/Render auto-provision)</li>
                      <li>✅ Rate limiting: 100 req/15min per IP globally</li>
                      <li>✅ Stricter limits on auth endpoints: 5 login attempts/15min</li>
                      <li>✅ CSRF protection with double-submit cookies</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Data Protection</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>✅ API keys in .env files (never committed to Git)</li>
                      <li>✅ MongoDB connection strings as environment variables</li>
                      <li>✅ Anonymous comment IP addresses hashed with salt</li>
                      <li>✅ User data export functionality (GDPR compliance)</li>
                      <li>✅ Account deletion with 30-day grace period</li>
                      <li>✅ Privacy policy and Terms of Service pages</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Anti-Abuse Measures</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>✅ hCaptcha/reCAPTCHA on registration and anonymous comments</li>
                      <li>✅ Honeypot fields in forms (hidden from users, trap bots)</li>
                      <li>✅ IP-based rate limiting with Redis (Upstash)</li>
                      <li>✅ Content moderation with soft deletes</li>
                      <li>✅ User reporting system for inappropriate content</li>
                      <li>✅ Admin dashboard for moderation (future enhancement)</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">Error Handling & Logging</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li>✅ Centralized error middleware in Express</li>
                      <li>✅ Generic error messages to client (no stack traces in production)</li>
                      <li>✅ Detailed logging to Sentry (free tier for error tracking)</li>
                      <li>✅ Winston logger for backend with log rotation</li>
                      <li>✅ Console errors suppressed in production frontend</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">5.2 Testing Strategy</h3>
                
                <div className="space-y-3">
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-indigo-900 mb-2">Backend Testing (Node.js/Express)</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Unit Tests (Jest):</strong> Test utility functions, data transformations, algorithms</li>
                      <li><strong>Integration Tests:</strong> Test API endpoints with supertest + in-memory MongoDB</li>
                      <li><strong>API Tests:</strong> Mock external API responses (arXiv, Semantic Scholar) using nock</li>
                      <li><strong>Coverage Target:</strong> 70%+ code coverage on critical paths</li>
                      <li><strong>Example Tests:</strong>
                        <ul className="list-circle list-inside pl-4 text-sm mt-1">
                          <li>POST /api/auth/register - validates input, hashes password, sends verification email</li>
                          <li>GET /api/papers/:id - returns merged data from arXiv + MongoDB</li>
                          <li>POST /api/comments - enforces rate limits, requires auth or CAPTCHA</li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Frontend Testing (React)</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Component Tests (React Testing Library):</strong> Test UI components in isolation</li>
                      <li><strong>Integration Tests:</strong> Test user flows with mock API responses (MSW)</li>
                      <li><strong>Accessibility Tests:</strong> jest-axe for automated a11y testing</li>
                      <li><strong>Example Tests:</strong>
                        <ul className="list-circle list-inside pl-4 text-sm mt-1">
                          <li>SearchBar component - handles input, triggers search on submit</li>
                          <li>PaperCard component - renders all metadata, bookmark button works</li>
                          <li>Login flow - validates form, shows errors, redirects on success</li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">End-to-End Testing (Playwright)</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Critical User Flows:</strong> Test complete journeys through the app</li>
                      <li><strong>Scenarios:</strong>
                        <ul className="list-circle list-inside pl-4 text-sm mt-1">
                          <li>Anonymous user searches paper → reads details → registers → bookmarks paper</li>
                          <li>Academic user logs in → views "For You" feed → clicks paper → generates AI summary</li>
                          <li>User posts comment → comment appears real-time for other viewers</li>
                          <li>User follows author → new papers from author appear in feed</li>
                        </ul>
                      </li>
                      <li><strong>Run on CI:</strong> GitHub Actions runs E2E tests on every PR</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">Performance Testing</h4>
                    <ul className="list-disc list-inside text-md space-y-1">
                      <li><strong>Lighthouse Audits:</strong> Target 90+ score for Performance, Accessibility, Best Practices</li>
                      <li><strong>Load Testing:</strong> Use k6 (free) to test API under 100 concurrent users</li>
                      <li><strong>Database Query Performance:</strong> Monitor slow queries with MongoDB Atlas metrics</li>
                      <li><strong>Bundle Size:</strong> Keep main JS bundle under 300KB with code splitting</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">5.3 Zero-Cost Deployment Strategy</h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-4">
                  <h4 className="font-semibold text-lg mb-3">Complete Free-Tier Stack</h4>
                  <p className="text-md text-gray-700 mb-4">
                    This deployment architecture achieves zero out-of-pocket costs while maintaining 
                    professional-grade infrastructure. All services used are production-ready with generous free tiers.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="border-l-4 border-blue-600 pl-4 bg-blue-50 p-3 rounded">
                    <h4 className="font-semibold text-blue-900">Frontend Deployment</h4>
                    <div className="text-md mt-2">
                      <div className="font-semibold">Platform: Vercel or Netlify</div>
                      <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                        <li>Automatic deployments from Git repository</li>
                        <li>Global CDN with automatic HTTPS certificates</li>
                        <li>Preview deployments for every pull request</li>
                        <li>Custom domain support (free)</li>
                        <li>Bandwidth: 100GB/month (Vercel) or 100GB/month (Netlify)</li>
                        <li>Build minutes: Unlimited for personal projects</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-l-4 border-green-600 pl-4 bg-green-50 p-3 rounded">
                    <h4 className="font-semibold text-green-900">Backend Deployment</h4>
                    <div className="text-md mt-2">
                      <div className="font-semibold">Platform: Render.com or Railway.app</div>
                      <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                        <li>Free hobby tier for Node.js applications</li>
                        <li>Automatic deployments from Git</li>
                        <li>HTTPS with automatic certificate renewal</li>
                        <li>Environment variables management</li>
                        <li>Limitation: Service "sleeps" after 15 minutes of inactivity (acceptable for portfolio)</li>
                        <li>750 hours/month runtime (sufficient for 24/7 uptime)</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-l-4 border-purple-600 pl-4 bg-purple-50 p-3 rounded">
                    <h4 className="font-semibold text-purple-900">Database Hosting</h4>
                    <div className="text-md mt-2">
                      <div className="font-semibold">Platform: MongoDB Atlas M0 (Free Tier)</div>
                      <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                        <li>512MB storage (sufficient for 10,000+ papers + user data)</li>
                        <li>Shared RAM and vCPU</li>
                        <li>Automatic backups (point-in-time recovery)</li>
                        <li>Built-in monitoring and performance metrics</li>
                        <li>Connection pooling and replica sets</li>
                        <li>No credit card required</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-l-4 border-yellow-600 pl-4 bg-yellow-50 p-3 rounded">
                    <h4 className="font-semibold text-yellow-900">Asynchronous Worker</h4>
                    <div className="text-md mt-2">
                      <div className="font-semibold">Platform: Render Cron Jobs or GitHub Actions</div>
                      <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                        <li><strong>Option 1 (Render):</strong> Free cron job service, runs scheduled tasks</li>
                        <li><strong>Option 2 (GitHub Actions):</strong> 2,000 minutes/month free, trigger via schedule</li>
                        <li>Schedule: Run every 1-6 hours to ingest new arXiv papers</li>
                        <li>Trigger backend webhook to start ingestion process</li>
                        <li>Worker processes API calls, enrichment, stores to MongoDB</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-l-4 border-red-600 pl-4 bg-red-50 p-3 rounded">
                    <h4 className="font-semibold text-red-900">Supporting Services (All Free Tier)</h4>
                    <div className="grid md:grid-cols-2 gap-2 text-sm mt-2">
                      <div className="bg-white p-2 rounded">
                        <div className="font-semibold">Redis Queue (Upstash)</div>
                        <div className="text-gray-600">10,000 commands/day free</div>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <div className="font-semibold">Email (SendGrid)</div>
                        <div className="text-gray-600">100 emails/day free</div>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <div className="font-semibold">CAPTCHA (hCaptcha)</div>
                        <div className="text-gray-600">Unlimited for non-enterprise</div>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <div className="font-semibold">Analytics (Google Analytics)</div>
                        <div className="text-gray-600">10M hits/month free</div>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <div className="font-semibold">Error Tracking (Sentry)</div>
                        <div className="text-gray-600">5,000 events/month free</div>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <div className="font-semibold">AI Summaries (Hugging Face)</div>
                        <div className="text-gray-600">Free inference API</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold mb-2">Cost Summary</h4>
                  <div className="text-center text-3xl font-bold text-green-600 mb-2">$0/month</div>
                  <p className="text-md text-gray-600 text-center">
                    All services operate on generous free tiers. This stack supports hundreds of concurrent users 
                    and thousands of papers without any hosting costs, making it perfect for a portfolio project 
                    that you can "brag about to a potential employer."
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold text-orange-900 mb-2">⚠️ Scaling Considerations (Future)</h4>
                  <ul className="list-disc list-inside text-md space-y-1">
                    <li><strong>If traffic exceeds free tiers:</strong> Migrate to paid plans with predictable costs</li>
                    <li><strong>MongoDB:</strong> M10 tier ($0.08/hour = ~$57/month) for 10GB storage</li>
                    <li><strong>Backend:</strong> Render Standard ($7/month) or Railway Pro ($5/month)</li>
                    <li><strong>CDN:</strong> Cloudflare Pages (free forever, unlimited bandwidth)</li>
                    <li><strong>Migration path is straightforward:</strong> Same codebase, just change deployment configs</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Part VI: Roadmap */}
          <section className="mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Rocket size={24} className="text-indigo-600" />
              Part VI: Development Roadmap & Timeline
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Phased Development Approach</h3>
                <p className="text-md text-gray-700 mb-4">
                  A strategic three-phase roadmap ensures core requirements are met first, followed by 
                  social features, and finally innovative enhancements. Each phase delivers a functional product.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-white border-l-4 border-green-600 p-4 rounded shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-green-900">Phase 1: Core MVP (Weeks 1-3)</h4>
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Essential</span>
                  </div>
                  <p className="text-md text-gray-600 mb-3">
                    Build the foundation that satisfies all mandatory project requirements
                  </p>
                  
                  <div className="space-y-2 text-md">
                    <div className="font-semibold text-gray-700">🏗️ Infrastructure Setup:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Initialize MERN stack project structure</li>
                      <li>Configure MongoDB Atlas free tier + Mongoose schemas</li>
                      <li>Set up Express.js server with basic middleware</li>
                      <li>Initialize React app with Material-UI and React Router</li>
                      <li>Configure environment variables and .gitignore</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">👤 User Authentication (2 Roles):</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Registration endpoint with bcrypt password hashing</li>
                      <li>Login endpoint with JWT generation</li>
                      <li>Role selection: Reader (default) and Academic</li>
                      <li>Protected routes with RBAC middleware</li>
                      <li>Frontend auth context and private route components</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🔍 Paper Search & Details:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Integrate arXiv API service layer</li>
                      <li>Search page with live API queries</li>
                      <li>Details page with hybrid data model (arXiv + MongoDB)</li>
                      <li>Create papers collection with basic metadata</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">💬 Basic Commenting System:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Comments collection with paperId and userId references</li>
                      <li>POST /api/comments endpoint with validation</li>
                      <li>Comment display on paper details page</li>
                      <li>Anonymous commenting with display name input</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">📑 Required Pages (6 minimum):</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Login/Register page</li>
                      <li>Home page (basic feed)</li>
                      <li>Profile page (user info, bookmarks)</li>
                      <li>Search page</li>
                      <li>Paper details page</li>
                      <li>Explore/Discover page</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">✅ Deliverables:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Functional MVP meeting all PDF requirements</li>
                      <li>UML class diagram in repository wiki</li>
                      <li>Basic responsive styling with MUI</li>
                      <li>Deploy to Vercel (frontend) + Render (backend)</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white border-l-4 border-blue-600 p-4 rounded shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-blue-900">Phase 2: Social & Curation (Weeks 4-5)</h4>
                    <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">Enhancement</span>
                  </div>
                  <p className="text-md text-gray-600 mb-3">
                    Add personalization, content discovery, and community features
                  </p>
                  
                  <div className="space-y-2 text-md">
                    <div className="font-semibold text-gray-700">👥 Follow System:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Follows collection for authors, categories, institutions</li>
                      <li>Follow/unfollow API endpoints</li>
                      <li>Follow buttons on paper details and author pages</li>
                      <li>Manage follows from profile page</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">📚 Bookmarking:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Bookmarks collection (many-to-many relationship)</li>
                      <li>localStorage bookmarking for anonymous users</li>
                      <li>Sync localStorage to account on login</li>
                      <li>Bookmark management on profile page</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🤖 Asynchronous Worker:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Separate Node.js worker process</li>
                      <li>Scheduled job to poll arXiv API hourly</li>
                      <li>Batch processing with 3-second delays</li>
                      <li>Store results in MongoDB papers collection</li>
                      <li>Deploy as Render Cron Job</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">📰 Content Curation:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>For You feed algorithm based on follows</li>
                      <li>Role-specific ranking (citations for Academic, engagement for Reader)</li>
                      <li>Explore page with Latest and Popular sections</li>
                      <li>MongoDB aggregation for popularity scoring</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🔒 Security Enhancements:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Rate limiting with express-rate-limit</li>
                      <li>CAPTCHA integration (hCaptcha) for anonymous comments</li>
                      <li>Input validation with Joi schemas</li>
                      <li>Helmet.js for secure headers</li>
                      <li>Anonymous IP hashing for spam prevention</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">⚡ Real-time Features:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Socket.io integration for real-time comments</li>
                      <li>Live notifications when new comments posted</li>
                      <li>Online user count on popular papers</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white border-l-4 border-purple-600 p-4 rounded shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-purple-900">Phase 3: Innovation & Polish (Weeks 6-8)</h4>
                    <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded">Differentiation</span>
                  </div>
                  <p className="text-md text-gray-600 mb-3">
                    Implement advanced features that make the platform truly unique
                  </p>
                  
                  <div className="space-y-2 text-md">
                    <div className="font-semibold text-gray-700">📊 Semantic Scholar Integration:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Enrich papers with citation and reference counts</li>
                      <li>Worker batches requests with 1-second delays</li>
                      <li>Store enrichment data in MongoDB</li>
                      <li>Fallback to cached data if API unavailable</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🤖 AI Summarization:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Integrate Hugging Face Inference API</li>
                      <li>Redis job queue (Upstash) for async processing</li>
                      <li>Generate AI Summary button on details page</li>
                      <li>Cache summaries in papers.aiSummary field</li>
                      <li>Consider Transformers.js for client-side option</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🕸️ Citation Graph Visualization:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Backend endpoint to fetch citation/reference data</li>
                      <li>Transform to graph format (nodes + edges)</li>
                      <li>Implement interactive visualization with Cytoscape.js</li>
                      <li>Click nodes to navigate, keyboard accessible</li>
                      <li>Export graph as PNG/SVG</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">👨‍🏫 Mentorship System:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Mentorship profile fields for Academic users</li>
                      <li>Matching algorithm based on research interests + seniority</li>
                      <li>Messages collection for private messaging</li>
                      <li>Mentor/mentee badges on profiles</li>
                      <li>Mutual consent flow before enabling chat</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">📝 Collaborative Annotations:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Integrate Annotator.js or similar library</li>
                      <li>Annotations collection with position data</li>
                      <li>Highlight abstract text to add inline discussions</li>
                      <li>Threaded replies on annotations</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🎮 Gamification:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Badge system with achievement tracking</li>
                      <li>Worker computes badges via aggregation queries</li>
                      <li>Display badges on user profiles</li>
                      <li>Weekly paper challenges with voting</li>
                      <li>Leaderboards for engagement</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🎨 UI/UX Polish:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Dark mode toggle with MUI theme</li>
                      <li>PWA configuration with service worker</li>
                      <li>Offline support for bookmarked papers</li>
                      <li>Skeleton loaders for better perceived performance</li>
                      <li>Micro-animations and transitions</li>
                      <li>Comprehensive Lighthouse audit (target 90+ scores)</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">📖 Reading Lists & Export:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>Create curated, shareable reading lists</li>
                      <li>Public/private visibility controls</li>
                      <li>BibTeX export for citations</li>
                      <li>Browser extension (optional stretch goal)</li>
                    </ul>

                    <div className="font-semibold text-gray-700 mt-3">🎯 Academic Role Distinct Interface:</div>
                    <ul className="list-disc list-inside text-sm space-y-1 pl-4">
                      <li>My Publications tab (auto-populated)</li>
                      <li>Citation metrics dashboard</li>
                      <li>Co-author network visualization</li>
                      <li>Mentorship center</li>
                      <li>Research impact tracking</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Appendices */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Appendices</h2>
            
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Appendix A: API Reference Quick Guide</h3>
                <div className="text-md space-y-2">
                  <div>
                    <div className="font-semibold">arXiv API Documentation:</div>
                    <a href="https://info.arxiv.org/help/api/user-manual.html" className="text-blue-600 hover:underline text-sm">
                      https://info.arxiv.org/help/api/user-manual.html
                    </a>
                  </div>
                  <div>
                    <div className="font-semibold">Semantic Scholar API:</div>
                    <a href="https://api.semanticscholar.org/api-docs/" className="text-blue-600 hover:underline text-sm">
                      https://api.semanticscholar.org/api-docs/
                    </a>
                  </div>
                  <div>
                    <div className="font-semibold">Hugging Face Inference API:</div>
                    <a href="https://huggingface.co/docs/api-inference" className="text-blue-600 hover:underline text-sm">
                      https://huggingface.co/docs/api-inference
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Appendix B: Key Libraries & Versions</h3>
                <div className="grid md:grid-cols-2 gap-2 text-sm">
                  <div className="bg-white p-2 rounded">
                    <strong>Backend:</strong> Node.js 18+, Express 4.18+, Mongoose 7.0+, bcrypt 5.1+, jsonwebtoken 9.0+
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>Frontend:</strong> React 18+, React Router 6+, Material-UI 5+, Socket.io-client 4+
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>Testing:</strong> Jest 29+, React Testing Library 14+, Playwright 1.40+
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>Visualization:</strong> Cytoscape.js 3.26+, Chart.js 4+
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Appendix C: Environment Variables Template</h3>
                <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
{`# Backend .env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/academiahub
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_REFRESH_SECRET=your-refresh-token-secret
SENDGRID_API_KEY=your-sendgrid-key
HCAPTCHA_SECRET=your-hcaptcha-secret
HUGGINGFACE_API_KEY=your-hf-key (optional)
REDIS_URL=redis://default:password@upstash-url:6379
SENTRY_DSN=your-sentry-dsn
CORS_ORIGIN=http://localhost:3000

# Frontend .env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_HCAPTCHA_SITEKEY=your-hcaptcha-sitekey
REACT_APP_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX`}
                </pre>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Appendix D: Deployment Checklist</h3>
                <div className="space-y-1 text-md">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>Environment variables configured in hosting platform</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>MongoDB Atlas IP whitelist set to 0.0.0.0/0 (allow all)</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>CORS origins updated for production domain</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>API rate limits configured appropriately</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>SSL certificates auto-provisioned and active</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>Error tracking (Sentry) configured</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>Analytics (Google Analytics) set up</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>Custom domain connected (optional)</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>README.md updated with project info</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>UML diagram added to repository wiki</span>
                  </label>
                </div>
              </div>

              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Appendix E: Future Enhancements</h3>
                <div className="text-md space-y-2">
                  <div><strong>Mobile App:</strong> React Native version for iOS/Android</div>
                  <div><strong>Advanced Search:</strong> Full-text search with Elasticsearch</div>
                  <div><strong>Recommendations:</strong> ML-based paper recommendations</div>
                  <div><strong>Collaboration:</strong> Shared annotation workspaces for research groups</div>
                  <div><strong>Integration:</strong> Connect with Zotero, Mendeley reference managers</div>
                  <div><strong>Internationalization:</strong> Multi-language support with i18next</div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="text-center text-md text-gray-500 border-t pt-6">
            <p className="mb-2">AcademiaHub - Architectural Blueprint v3.0</p>
            <p>A comprehensive, zero-cost social platform for scholarly research</p>
            <p className="mt-4 text-sm">
              Document generated: {new Date().toLocaleDateString()} | 
              Total Pages: 22 | 
              Estimated Reading Time: 45 minutes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademiaHubBlueprint;