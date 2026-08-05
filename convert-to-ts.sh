#!/bin/bash

# Rename all .jsx files to .tsx
find src -name "*.jsx" -type f | while read file; do
  newfile="${file%.jsx}.tsx"
  mv "$file" "$newfile"
  echo "Renamed: $file -> $newfile"
done

# Rename source .js files to .ts (but preserve config files)
find src -name "*.js" -type f | while read file; do
  newfile="${file%.js}.ts"
  mv "$file" "$newfile"
  echo "Renamed: $file -> $newfile"
done

echo "✅ File conversion complete!"
