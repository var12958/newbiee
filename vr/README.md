# 360° VR Panorama Images

This folder contains equirectangular panorama images for the VOYAGEUR VR viewer.

## File Naming Convention

All panorama files must follow this naming pattern:

### Destinations Page Panoramas
- `bali-tanah-lot.jpg` - Tanah Lot Temple, Bali
- `bali-rice-terraces.jpg` - Tegallalang Rice Terraces, Bali
- `bali-uluwatu.jpg` - Uluwatu Cliff, Bali
- `tokyo-shibuya.jpg` - Shibuya Crossing, Tokyo
- `tokyo-fuji.jpg` - Mount Fuji, Tokyo
- `tokyo-sensoji.jpg` - Senso-ji Temple, Tokyo
- `santorini-oia.jpg` - Oia Village, Santorini
- `santorini-caldera.jpg` - Santorini Caldera
- `santorini-fira.jpg` - Fira Cliffside, Santorini
- `paris-eiffel.jpg` - Eiffel Tower, Paris
- `paris-louvre.jpg` - Louvre Museum, Paris
- `paris-champs.jpg` - Champs-Élysées, Paris
- `rome-colosseum.jpg` - Colosseum, Rome
- `rome-vatican.jpg` - Vatican City, Rome
- `rome-trevi.jpg` - Trevi Fountain, Rome
- `maldives-lagoon.jpg` - Crystal Lagoon, Maldives
- `maldives-reef.jpg` - Underwater Reef, Maldives
- `maldives-bungalow.jpg` - Overwater Bungalow View, Maldives
- `sydney-opera.jpg` - Sydney Opera House, Sydney
- `sydney-bondi.jpg` - Bondi Beach, Sydney
- `sydney-bridge.jpg` - Harbour Bridge, Sydney
- `safari-mara.jpg` - Maasai Mara Savanna, Safari
- `safari-kilimanjaro.jpg` - Mount Kilimanjaro, Safari
- `safari-amboseli.jpg` - Amboseli Wildlife, Safari
- `newyork-times-square.jpg` - Times Square, New York
- `newyork-central-park.jpg` - Central Park, New York
- `newyork-brooklyn-bridge.jpg` - Brooklyn Bridge, New York
- `rio-christ.jpg` - Christ the Redeemer, Rio de Janeiro
- `rio-copacabana.jpg` - Copacabana Beach, Rio de Janeiro
- `rio-sugarloaf.jpg` - Sugarloaf Mountain, Rio de Janeiro
- `bangkok-wat-phra.jpg` - Wat Phra Kaew, Bangkok
- `bangkok-phi-phi.jpg` - Phi Phi Islands, Bangkok
- `bangkok-chao-phraya.jpg` - Chao Phraya River, Bangkok

## Panorama Image Requirements

### Format
- **File Type**: JPG or PNG
- **Projection**: Equirectangular (360° x 180°)
- **Optimal Size**: 4096×2048 or 2048×1024 pixels
- **File Size**: < 5MB per image for optimal loading

### How to Create Equirectangular Panoramas

1. **Using Equirectangular Photos**: Download royalty-free 360° panoramas from:
   - [Wikimedia Commons - Panoramas](https://commons.wikimedia.org/)
   - [Flickr - Equirectangular Photos](https://www.flickr.com/)
   - [Pexels 360°](https://www.pexels.com/)
   - [Pixabay 360°](https://pixabay.com/)

2. **Using PTGui or Hugin**: Stitch multiple photos into a panorama
   - Export as equirectangular projection
   - Recommended: 2048×1024 or 4096×2048 resolution

3. **Using AI Tools**: Generate 360° panoramas from single images
   - Some AI tools can convert flat images to 360° format
   - Ensure proper equirectangular projection

### Testing

Once you add panorama files:

1. **On Destinations Page**: 
   - Navigate to `destinations.html`
   - Scroll down to "Explore in VR" section
   - Click destination buttons to load different 360° scenes
   - Drag mouse to explore the panorama (or touch on mobile)

2. **On Packages Page**:
   - Navigate to `packages.html`
   - Expand a package card by clicking "View Itinerary"
   - Locate "Explore this destination in 360°" section
   - Click location buttons to switch between panoramas

## Troubleshooting

### Panorama Not Loading
- Check file exists with exact filename
- Verify file is in equirectangular format
- Check browser console for error messages
- File size < 5MB recommended

### Viewer Not Working
- Ensure Pannellum library loads (check browser DevTools console)
- Verify `#panorama` element exists in HTML
- Check JavaScript console for errors

### Performance Issues
- Reduce panorama image resolution
- Compress images with TinyJPG or similar
- Check for CORS/cross-origin issues

## Browser Compatibility

Pannellum works best on:
- Chrome/Edge 60+
- Firefox 55+
- Safari 11+
- Mobile browsers (iOS Safari 11+, Chrome Mobile)

## Need Help?

- [Pannellum Documentation](https://pannellum.org/)
- [Equirectangular Projection Guide](https://en.wikipedia.org/wiki/Equirectangular_projection)
