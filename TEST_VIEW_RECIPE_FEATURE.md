# Testing the "View Recipe" Popup Feature

## Feature Overview
When a user creates a new recipe, all other connected users see a notification popup that includes:
- Recipe image
- Recipe title
- Recipe author
- **"View Recipe →" button** (NEW)
- Close button (✕)

Clicking the "View Recipe →" button navigates to the full recipe details page.

## Prerequisites
- Backend running: `cd backend && npm start`
- Frontend running: `npm run dev`
- Both servers must be running for Socket.io to work

## Testing Steps

### Setup
1. Open two browser windows/tabs pointing to `http://localhost:5173`
2. Log in with **different users** in each tab (or same user in incognito mode)
3. Keep both windows visible side-by-side

### Test 1: Basic View Recipe Link
1. In **Tab A**, go to "Create Recipe" section
2. Fill in recipe details:
   - Title: "Test Pizza"
   - Ingredients: "dough, sauce, cheese"
   - Image: Select any image
   - Tags: (optional)
3. Click "Create Recipe"
4. Watch **Tab B** for notification popup
5. Verify popup shows:
   - ✓ Recipe image
   - ✓ "New Recipe!" title
   - ✓ Recipe title ("Test Pizza")
   - ✓ Recipe author (your name in Tab A)
   - ✓ "View Recipe →" button in green

### Test 2: Click View Recipe Button
1. Click the "View Recipe →" button in the popup (Tab B)
2. Verify:
   - ✓ Popup dismisses immediately
   - ✓ Page navigates to recipe detail page
   - ✓ Recipe details load correctly
   - ✓ All recipe information is displayed (title, ingredients, author, image)

### Test 3: Auto-Dismiss Still Works
1. Create another recipe in Tab A
2. Watch the popup appear in Tab B
3. Wait 5 seconds without clicking anything
4. Verify:
   - ✓ Popup automatically disappears
   - ✓ No navigation occurs (unless you clicked the button)

### Test 4: Close Button Still Works
1. Create another recipe in Tab A
2. Watch the popup appear in Tab B
3. Click the close button (✕) in the top-right corner
4. Verify:
   - ✓ Popup disappears immediately
   - ✓ No navigation occurs

### Test 5: Recipe ID in Payload
1. Open browser developer tools (F12)
2. Go to Network tab
3. Create a recipe
4. Look for socket.io connection events
5. Verify the event payload includes `_id` field

## Expected Behavior

| Action | Result |
|--------|--------|
| Create recipe | Notification appears on other users' screens |
| Click "View Recipe →" | Navigate to /recipes/{id}, popup closes |
| Click close (✕) | Popup closes, no navigation |
| Wait 5 seconds | Popup auto-dismisses if no action taken |
| View recipe page | All recipe details display correctly |

## Troubleshooting

### Popup doesn't appear
- Check that Socket.io is connected (check browser console)
- Verify backend is running (`curl http://localhost:3001/api/v1/recipes`)
- Check browser console for errors

### "View Recipe" button doesn't work
- Check that react-router-dom is working (try navigating normally)
- Check browser console for navigation errors
- Verify recipe ID is being passed correctly

### View Recipe button text looks wrong
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Restart dev server (`npm run dev`)

## Code Changes Summary

### NotificationPopup.jsx
```jsx
// Added onViewRecipe handler
const handleViewRecipe = () => {
  onDismiss()
  onViewRecipe(recipe._id)
}

// Added button
<button className='notification-popup__view-link' onClick={handleViewRecipe}>
  View Recipe →
</button>
```

### Recipes.jsx
```jsx
// Added navigation hook
const navigate = useNavigate()

// Added handler
const handleViewRecipe = (recipeId) => {
  navigate(`/recipes/${recipeId}`)
}

// Pass handler to component
<NotificationPopup
  recipe={notification}
  onDismiss={handleDismissNotification}
  onViewRecipe={handleViewRecipe}
/>
```

## Browser DevTools Tips

### Check Socket.io Events
1. Open Console
2. Create a recipe
3. Look for messages about recipe:created event
4. Check the event payload includes `_id`

### Monitor Navigation
1. Open Application tab
2. Navigate using "View Recipe" button
3. URL should change to `/recipes/{id}`
4. Recipe detail page should load

### Check Network Tab
1. Filter for "socket.io" or "poll"
2. Watch for recipe:created events
3. Verify payload structure

## Performance Notes
- Popup dismisses after 5 seconds to avoid clutter
- Navigation is instant (no loading delay)
- CSS animation is smooth (0.3s slide-in)
- No memory leaks (listeners properly cleaned up)
