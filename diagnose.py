with open(r'c:\Users\vishr\OneDrive\Desktop\vish\style.css') as f:
    lines = f.readlines()

# Check last 10 lines
print("Last 10 lines:")
for i in range(max(0, len(lines)-10), len(lines)):
    line = lines[i]
    print(f'Line {i+1}: {repr(line)[:100]}')

# Count braces in last 10 linesprint("\nBrace analysis of last 10 lines:")
depth = sum(lines[i].count('{') - lines[i].count('}') for i in range(max(0, len(lines)-100), len(lines)))
print(f"Net depth contribution from last 100 lines: {depth}")

# Get the final depth by counting all braces
total_open = sum(l.count('{') for l in lines)
total_close = sum(l.count('}') for l in lines)
print(f"\nTotal: {total_open} opens, {total_close} closes, diff={total_open - total_close}")
