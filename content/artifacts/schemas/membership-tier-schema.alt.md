# Membership Tier Schema — Alt Text

Two membership tiers defined. Associate (free): access to public resources, member directory view, and the associate library; restricted from premium library, exclusive events, and direct contact list. Full Member (£120/year): access to all content with no restrictions.

Two CMS collections. Resources: six fields — title (Text), description (TextArea), file (Document), accessLevel (Text — values: associate or full-member, checked server-side before query results are returned), category (Reference to Categories), and publishedAt (Date). MemberProfiles: five fields — memberId (Text, synced from Wix Members on signup via a triggered function), displayName (Text), certLevel (Text), bio (TextArea, optional), and directoryOptIn (Boolean — false means the member is excluded from directory queries). One relation: Resources.category is ManyToOne to Categories.
