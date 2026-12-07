print("Finding the Second Largest Number")
def second_largest(nums):
  biggest = None
  second = None
  for n in nums:
     if biggest is None or n > biggest:
          second = biggest
          biggest = n
  print (n,"->", "biggest",biggest , "second",second)
  return second
 
print (second_largest([4,9,2,7]))

