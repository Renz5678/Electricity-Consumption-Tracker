class Consumption:
    def __init__(self, id=None, deviceName=None, deviceType=None, wattage=0.0, hours=0.0):
        self.id = id
        self.deviceName = deviceName
        self.deviceType = deviceType
        self.wattage = wattage
        self.hours = hours

    def compute_consumption(self):
        return (self.wattage * self.hours) / 1000
    
    def __repr__(self):
        return f"<Device {self.id}: {self.deviceName} ({self.deviceType})>"