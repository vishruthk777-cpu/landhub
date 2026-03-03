with open(r'c:\Users\vishr\OneDrive\Desktop\vish\style.css') as f:
    lines = f.readlines()

depth = 0
max_depth = 0
max_depth_line = 0
depth_history = []

for i, line in enumerate(lines, 1):
    old_depth = depth
    depth += line.count('{') - line.count('}')
    
    if depth > max_depth:
        max_depth = depth
        max_depth_line = i
    
    # Track unusual depth changes
    if abs(depth - old_depth) > 1:
        depth_history.append((i, old_depth, depth, line.rstrip()[:80]))

print(f"Maximum depth: {depth} at line {max_depth_line}")
print(f"Final depth: {depth}\n")

print("Unusual depth changes (jumps > 1):")
for line_num, old_d, new_d, content in depth_history:
    print(f"Line {line_num}: {old_d}->{new_d} | {content}")
