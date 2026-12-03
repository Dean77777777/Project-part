INFR 3120-Fall26-Project

Mikayla Rojas
Dean Pilieci

Citation #1: 
Stack Overflow code for using .env to secure MONGODB connection string and keep password private by storing .env in .gitignore
https://stackoverflow.com/questions/62759524/using-dot-env-for-my-mongodb-username-password

EXAMPLE CODE FROM STACK OVERFLOW: 
In .env:
MONGODB_URI=mongodb+srv://<username>:<password>@jons-thoughts.xpo8p.mongodb.net/jons-thoughts?retryWrites=true&w=majority
In app.js: 
mongoose.connect(process.env.MONGODB_URI)

Citation #2:
Stack Overflow code for converting date input to a formatted string (implemented on edit.ejs and list.ejs): 
https://stackoverflow.com/questions/28729634/set-values-in-input-type-date-and-time-in-javascript/58252034?

EXAMPLE CODE FROM STACK OVERFLOW: 
let dateInputFormatted = tmp.toISOString().split('T')[0];

Citation #3: 
Bootstrap code used for styling tables, footer, and form inputs (note that much of this code is adapted from the lectures)
https://getbootstrap.com/

Citation #4: 
Fontawesome free icons used from https://www.npmjs.com/package/@fortawesome/fontawesome-free

Citation #5: 
Using requireAuth() as a middleware argument to protect certain functions like create, edit, and delete
Adapted from Clerk.com: https://clerk.com/docs/reference/express/require-auth

Code from Clerk.com that was used for inspiration
// Apply middleware to a specific route
// Redirects to the homepage if the user is not authenticated
app.get('/protected', requireAuth(), (req, res) => {
  res.send('This is a protected route.')
})

Citation #6: 
Stack Overflow code for prompting a confirm box when deleting: 
https://stackoverflow.com/questions/9139075/how-to-show-a-confirm-message-before-delete

onclick="return confirm('Are you sure you want to mark this item as Found? This will remove the item from the database.')">
<i class="fas fa-check"></i> Found</a>

