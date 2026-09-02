export function filterProviders(providers = [], query = '', department = 'All') {
  const normalized = query.trim().toLowerCase();
  return providers.filter(provider => {
    const matchesQuery = !normalized || [provider.name, provider.specialization, provider.department]
      .filter(Boolean).some(value => value.toLowerCase().includes(normalized));
    const matchesDepartment = department === 'All' || provider.department === department;
    return matchesQuery && matchesDepartment;
  });
}

export function providerAvailability(provider, date, appointments = []) {
  const booked = appointments.filter(a => a.providerId === provider.id && a.date === date && a.status !== 'Cancelled');
  return { providerId: provider.id, date, booked: booked.length, slotsRemaining: Math.max(0, Number(provider.dailyCapacity || 12) - booked.length) };
}

export function providerWorkload(providers = [], appointments = []) {
  return providers.map(provider => {
    const active = appointments.filter(a => a.providerId === provider.id && !['Cancelled', 'Completed'].includes(a.status)).length;
    const completed = appointments.filter(a => a.providerId === provider.id && a.status === 'Completed').length;
    return { id: provider.id, name: provider.name, active, completed, total: active + completed };
  }).sort((a, b) => b.total - a.total);
}

export function canBook(provider, date, appointments = []) {
  return providerAvailability(provider, date, appointments).slotsRemaining > 0;
}
